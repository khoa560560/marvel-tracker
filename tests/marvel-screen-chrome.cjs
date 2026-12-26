// Run at repository root with playwright-core and Chrome available.
const {chromium}=require("playwright-core");
const fs=require("node:fs"),assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"google-chrome",args:["--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"]});
 try{
  const errors=[],sockets=new Set(),events=[];
  // Speak the Realtime JSON protocol locally. Both browser contexts run the unmodified app.
  function relay(ws){
    const c={ws};sockets.add(c);ws.onClose(()=>sockets.delete(c));
    function send(to,topic,event,payload,ref=null){
      to.ws.send(JSON.stringify(to.array?[to.join||null,ref,topic,event,payload]:{topic,event,payload,ref}));
    }
    ws.onMessage(raw=>{
      // Supabase encodes user broadcasts as a 7-byte header followed by UTF-8 fields.
      if(Buffer.isBuffer(raw)&&raw[0]===3){
        assert.equal(raw[6],1);
        const start=7+raw[1]+raw[2],end=start+raw[3],body=end+raw[4];
        const topic=raw.toString("utf8",start,end),event=raw.toString("utf8",end,body);
        const payload=JSON.parse(raw.toString("utf8",body+raw[5]));
        if(event==="wp-pause"||event==="wp-sync"&&events.length<35)console.log(event,payload.paused,payload.running,payload.sec);
        events.push(event);
        for(const peer of sockets)if(peer!==c&&peer.topic===topic)send(peer,topic,"broadcast",{type:"broadcast",event,payload});
        return;
      }
      const d=JSON.parse(raw);c.array=Array.isArray(d);
      const {topic,event,payload,ref}=c.array?{topic:d[2],event:d[3],payload:d[4],ref:d[1]}:d;
      if(event==="phx_join"){c.topic=topic;c.join=ref;c.key=payload.config?.presence?.key}
      const peers=[...sockets].filter(p=>p.topic===topic);
      if(ref!=null)send(c,topic,"phx_reply",{status:"ok",response:{}},ref);
      if(event==="presence"&&payload.event==="track")c.meta=payload.payload;
      if(event==="phx_join"||event==="presence"){
        const state={};
        for(const p of peers)if(p.meta)state[p.key]={metas:[{...p.meta,phx_ref:p.key}]};
        for(const p of peers)send(p,topic,"presence_state",state);
      }
      if(event==="broadcast"){
        events.push(payload.event);
        for(const p of peers)if(p!==c)send(p,topic,"broadcast",payload);
      }
    });
  }
  async function cinema(){
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  page.on("pageerror",e=>errors.push(e.message));
  await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{value:{writeText:async url=>window.invitation=url}}));
  page.setDefaultTimeout(25000);
  await page.routeWebSocket(/supabase/,relay);
  await page.route("**/*",r=>{
   const url=new URL(r.request().url());
   if(url.host==="www.youtube.com")return r.fulfill({contentType:"text/html",body:'<button style="position:absolute;right:18%;bottom:5%;height:42px;width:58px" onclick="this.textContent=String(1)">CC</button>'});
   if(url.origin!=="http://localhost:5173")return r.abort();
   const path=url.pathname==="/"?"index.html":url.pathname.slice(1);
   if(!/^[\w./-]+$/.test(path)||path.includes("..")||!fs.existsSync(path))return r.abort();
   return r.fulfill({path});
  });
  return page;
  }
  const page=await cinema();
  await page.goto("http://localhost:5173/?cinema=marvel");
  await page.locator(".mh-hall[data-state=ready]").waitFor();
  const launch=async url=>{
    if(!await page.locator(".mh-dock").isVisible())await page.locator(".mh-film").click();
    await page.locator(".mh-dock form input").fill(url);
    await page.locator(".mh-dock").getByRole("button",{name:"Phát",exact:true}).click();
  };
  // Chrome's actual media element and native text track API with a deterministic test movie.
  const video=Buffer.from(await page.evaluate(async()=>{
    const canvas=document.createElement('canvas');canvas.width=320;canvas.height=180;
    const ctx=canvas.getContext('2d'),stream=canvas.captureStream(10);
    const rec=new MediaRecorder(stream,{mimeType:"video/webm;codecs=vp8"});
    const data=[];rec.ondataavailable=e=>data.push(e.data);
    const stopped=new Promise(r=>rec.onstop=r);rec.start();
    for(let i=0;i<150;i++){ctx.fillStyle="navy";ctx.fillRect(0,0,320,180);ctx.fillStyle="white";ctx.fillText(String(i),20,90);await new Promise(r=>setTimeout(r,100))}
    rec.stop();await stopped;stream.getTracks().forEach(t=>t.stop());
    return Array.from(new Uint8Array(await new Blob(data).arrayBuffer()));
  }));
  const movie=r=>{
    const start=Number(r.request().headers().range?.match(/bytes=(\d+)/)?.[1]||0);
    return r.fulfill({status:206,headers:{"Accept-Ranges":"bytes","Content-Range":"bytes "+start+"-"+(video.length-1)+"/"+video.length},contentType:"video/webm",body:video.subarray(start)});
  };
  await page.route("**/film.webm",movie);
  await launch("http://localhost:5173/film.webm");
  await page.waitForFunction(()=>document.querySelector(".mh-player video")?.currentTime>.01);
  const screen=page.locator(".mh-watch");
  await screen.locator(".mh-watch-hit").click();
  await page.waitForFunction(()=>document.querySelector(".mh-player video").paused);
  assert.ok(await page.locator(".mh-player video").evaluate(v=>!v.ended),"explicit pause before end");
  await page.locator(".mh-player video").evaluate(v=>{
    const t=v.addTextTrack("subtitles","Tiếng Việt","vi");
    t.addCue(new VTTCue(0,55,"Xin chào"));t.mode="showing";
  });
  const mode=()=>page.locator(".mh-player video").evaluate(v=>v.textTracks[0].mode);
  await screen.locator('button[aria-label="Phụ đề (C)"]').click();
  await screen.getByText("Tắt phụ đề",{exact:true}).click();
  assert.equal(await mode(),"disabled");
  await page.keyboard.press("c");assert.equal(await mode(),"showing");
  await page.keyboard.press("m");assert.equal(await page.locator(".mh-player video").evaluate(v=>v.muted),true);
  await page.keyboard.press("v");await page.locator(".mh-hall[data-focus=true]").waitFor();
  assert.equal(await mode(),"showing");
  console.log("PASS Chrome projected controls, pause, CC off and on, mute, expand");
  await page.locator(".mh-film").click();
  await page.locator(".mh-share").first().click();
  await page.waitForFunction(()=>window.invitation);
  const invite=new URL(await page.evaluate(()=>window.invitation));
  await page.locator(".mh-film").click();
  console.log("Invite issued");
  const guest=await cinema();
  await guest.route("**/film.webm",movie);
  await guest.goto("http://localhost:5173/"+invite.search);
  await guest.locator(".mh-solo[data-host=false] .mh-player video").waitFor();
  await guest.waitForFunction(()=>document.querySelector(".mh-player video")?.readyState>=2);
  console.log("Viewer received movie");
  assert.ok(events.includes("wp-yt"));
  await guest.waitForFunction(()=>document.querySelector(".mh-player video").paused);
  await guest.locator(".mh-player video").evaluate(v=>{v.addTextTrack("captions","Việt","vi").mode="showing"});
  await guest.keyboard.press("c");
  assert.equal(await guest.locator(".mh-player video").evaluate(v=>v.textTracks[0].mode),"disabled");
  assert.equal(await mode(),"showing");
  assert.equal(await guest.locator('.mh-watch button[aria-label="Phát tiếp"]').count(),0);
  console.log("Viewer paused, captions independent");
  await screen.locator(".mh-watch-hit").click();
  await page.waitForTimeout(540);
  const inspect=p=>p.locator(".mh-player video").evaluate(v=>[v.paused,v.ended,v.seeking,v.currentTime,v.duration,v.readyState]);
  console.log("Playback",await inspect(page),await inspect(guest));
  await guest.waitForFunction(()=>{const v=document.querySelector(".mh-player video");return !v.paused&&v.currentTime>2.5});
  // A slow machine answers for the two pages at different moments, so compare both films at the same clock time.
  const began=p=>p.locator(".mh-player video").evaluate(v=>v.paused?NaN:Date.now()/1000-v.currentTime);
  let gap;
  for(let i=0;i<20&&!(gap<.35);i++){
    if(i)await page.waitForTimeout(100);
    const [host,viewer]=await Promise.all([page,guest].map(began));gap=Math.abs(host-viewer);
  }
  console.log("Playing, seconds apart",gap);
  assert.ok(gap<.35);
  await screen.locator(".mh-watch-hit").click();
  await Promise.all([guest,page].map(p=>p.waitForFunction(()=>document.querySelector(".mh-player video").paused)));
  assert.ok(events.includes("wp-sync")&&events.includes("wp-pause"));
  await page.waitForTimeout(1400);
  const times=await Promise.all([page,guest].map(p=>p.locator(".mh-player video").evaluate(v=>v.currentTime)));
  console.log("Paused movie positions",times);
  assert.ok(Math.abs(times[0]-times[1])<.3);
  console.log("PASS Chrome host + guest: late invite, independent captions, resume and pause (simulated Realtime relay)");
  await launch("https://www.youtube.com/watch?v=M7lc1UVf-VE");
  const frame=page.locator(".mh-player iframe");
  await frame.waitFor();
  assert.equal(new URL(await frame.getAttribute("src")).searchParams.get("controls"),"1");
  assert.equal(await frame.evaluate(el=>getComputedStyle(el).pointerEvents),"auto");
  if(await page.locator(".mh-dock").isVisible())await page.locator(".mh-film").click();
  const native=page.frameLocator(".mh-player iframe").getByRole("button");
  await native.click();
  await page.frameLocator(".mh-player iframe").getByRole("button",{name:"1"}).waitFor({timeout:4500});
  assert.deepEqual(errors,[]);
  console.log("PASS native iframe receives input (fixture, not live YouTube)");
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
