// Run at repository root with playwright-core and Chrome available.
const {chromium}=require("playwright-core");
const fs=require("node:fs"),assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"google-chrome",args:["--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"]});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  page.setDefaultTimeout(15000);
  await page.routeWebSocket(/supabase/,s=>s.close());
  await page.route("**/*",r=>{
   const url=new URL(r.request().url());
   if(url.host==="www.youtube.com")return r.fulfill({contentType:"text/html",body:'<button onclick="document.title=String(1)">CC</button>'});
   if(url.origin!=="http://localhost:5173")return r.abort();
   const path=url.pathname==="/"?"index.html":url.pathname.slice(1);
   if(!/^[\w./-]+$/.test(path)||path.includes("..")||!fs.existsSync(path))return r.abort();
   return r.fulfill({path});
  });
  await page.goto("http://localhost:5173/?cinema=marvel");
  await page.locator(".mh-hall[data-state=ready]").waitFor();
  const launch=async url=>{
    if(!await page.locator(".mh-dock").isVisible())await page.locator(".mh-film").click();
    await page.locator(".mh-dock input").fill(url);
    await page.locator(".mh-dock").getByRole("button",{name:"Phát",exact:true}).click();
  };
  // Chrome's actual media element and native text track API with a deterministic test movie.
  const video=Buffer.from(await page.evaluate(async()=>{
    const canvas=document.createElement('canvas');canvas.width=320;canvas.height=180;
    const ctx=canvas.getContext('2d'),stream=canvas.captureStream(10);
    const rec=new MediaRecorder(stream,{mimeType:"video/webm;codecs=vp8"});
    const data=[];rec.ondataavailable=e=>data.push(e.data);
    const stopped=new Promise(r=>rec.onstop=r);rec.start();
    for(let i=0;i<30;i++){ctx.fillStyle="navy";ctx.fillRect(0,0,320,180);ctx.fillStyle="white";ctx.fillText(String(i),20,90);await new Promise(r=>setTimeout(r,100))}
    rec.stop();await stopped;stream.getTracks().forEach(t=>t.stop());
    return Array.from(new Uint8Array(await new Blob(data).arrayBuffer()));
  }));
  await page.route("**/film.webm",r=>r.fulfill({contentType:"video/webm",body:video}));
  await launch("http://localhost:5173/film.webm");
  await page.waitForFunction(()=>document.querySelector(".mh-player video")?.currentTime>.01);
  const screen=page.locator(".mh-watch");
  await screen.locator(".mh-watch-hit").click({force:true,position:{x:960,y:370}});
  await page.waitForFunction(()=>document.querySelector(".mh-player video").paused);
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
  await launch("https://www.youtube.com/watch?v=M7lc1UVf-VE");
  const frame=page.locator(".mh-player iframe");
  await frame.waitFor();
  assert.equal(new URL(await frame.getAttribute("src")).searchParams.get("controls"),"1");
  assert.equal(await frame.evaluate(el=>getComputedStyle(el).pointerEvents),"auto");
  await page.frameLocator(".mh-player iframe").getByRole("button",{name:"CC"}).click();
  assert.equal(await page.frameLocator(".mh-player iframe").locator("html").evaluate(el=>el.ownerDocument.title),"1");
  assert.deepEqual(errors,[]);
  console.log("PASS native iframe receives input (fixture, not live YouTube)");
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
