// Run with Node 20+, playwright-core and Google Chrome. Two isolated profiles,
// public production app, no stored login, no interception of media or signaling.
const {chromium}=require('playwright-core');
const origin='https://khoa560560.github.io',base=origin+'/marvel-tracker/';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const safe=s=>String(s).replace(/MCU-\d+/gi,'[room]').replace(/https?:\/\/\S+/g,'[url]').split('\n')[0].slice(0,160);
const log=(name,value)=>console.log('QA',name,JSON.stringify(value));
function check(ok,msg){if(!ok)throw Error(msg)}
const counts=[{},{}];
async function open(browser,index,url){
 const ctx=await browser.newContext({viewport:{width:1366,height:820},locale:'en-US'});
 if(!index)await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin});
 const p=await ctx.newPage();
 const codes={};
 p.on('response',r=>{
   const u=new URL(r.url());
   if(u.hostname.endsWith('googlevideo.com')||u.hostname.endsWith('youtube.com')&&/youtubei\/v1\/player|\/embed\//.test(u.pathname)){
     const kind=u.hostname.endsWith("googlevideo.com")?"media":u.pathname.includes("youtubei")?"player":"embed";
     const key=kind+'-'+r.status();
     if(!codes[key]){codes[key]=true;log("status "+index,key)}
   }
 });
 await p.addInitScript(()=>{
   window.reportYT=[];
   window.addEventListener("message",e=>{
     if(e.origin!=="https://www.youtube.com")return;
     try{
       const d=JSON.parse(e.data);
       const val=d.event==="onError"?["error",d.info]:typeof d.info?.playerState==="number"?[d.info.playerState,d.info.duration]:null;
       if(val&&window.reportYT.length<10)window.reportYT.push(val)
     }catch{}
   })
 });p.setDefaultTimeout(18000);
 p.on('websocket',ws=>{
   if(!ws.url().includes('.supabase.co/realtime/v1/'))return;
   const stats=counts[index];
   stats.open=(stats.open||0)+1;
   for(const kind of ['framesent','framereceived'])ws.on(kind,({payload})=>{
     const m=payload.toString().match(/wp-(sync|pause|seek|yt|clock|req|iam)\b/);
     if(m){const k=(kind==='framesent'?'sent-':'in-')+m[0];stats[k]=(stats[k]||0)+1}
   });
 });
 p.on('pageerror',e=>log('page error',safe(e.message)));
 p.on('response',r=>{if(/\/assets\/marvel-hall.js/.test(r.url()))log('hall '+index,new URL(r.url()).searchParams.get('v'))});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:35000});
 await p.locator('.mh-hall[data-state=ready]').waitFor({timeout:30000});
 return p;
}
async function dock(page,show){
 if(await page.locator('.mh-dock').isVisible()!==show)await page.locator('.mh-film').click();
 if(show)await page.locator('.mh-dock').waitFor();
}
async function movie(p,url){
 await dock(p,true);
 await p.locator('.mh-dock input').fill(url);
 await p.locator('.mh-dock').getByRole('button',{name:'Phát',exact:true}).click();
 await dock(p,false);
}
async function restoreFocus(p){
 await dock(p,false);
 if(!await p.locator('.mh-hall[data-focus=true]').count())await p.keyboard.press('v');
 await p.locator('.mh-hall[data-focus=true]').waitFor();
}
async function makeRoom(browser){
 const host=await open(browser,0,base+'?cinema=marvel');
 await dock(host,true);
 await host.locator('.mh-dock .mh-share').first().click();
 await host.locator('.mh-dock').getByText(/1 người trong rạp/).waitFor({timeout:20000});
 const link=new URL(await host.evaluate(()=>navigator.clipboard.readText()));
 check(link.origin===origin&&/^MCU-\d+$/.test(link.searchParams.get('room')),'Missing invite');
 const guest=await open(browser,1,link.href);
 await host.locator('.mh-dock').getByText(/2 người trong rạp/).waitFor();
 check(await guest.locator('.mh-solo[data-host=false]').count()===1,'Guest role');
 log('room',{presence:2,stats:counts});
 await restoreFocus(host);await restoreFocus(guest);
 return [host,guest];
}
async function ytFrame(p,id){
 const frame=p.locator('.mh-player iframe[src*="/embed/'+id+'"]');
 await frame.waitFor();
 const f=await (await frame.elementHandle()).contentFrame();
 check(f&&new URL(f.url()).origin==='https://www.youtube.com','No YouTube embed');
 return f;
}
async function read(frame,yt=true){
 return frame.evaluate(isYT=>{
   const v=document.querySelector(isYT?'video.html5-main-video':'.mh-player video');
   const error=isYT?document.querySelector('.ytp-error-content-wrap,.ytp-error-content,.ytp-error,.ytp-error-screen')?.innerText:document.querySelector('.mh-player p')?.innerText;
   return {at:Date.now(),pos:v?.currentTime,paused:v?.paused,ended:v?.ended,
     state:v?.readyState,rate:v?.playbackRate,width:v?.videoWidth,duration:v?.duration,
     ad:!!document.querySelector('.ad-showing'),err:(error||'').replace(/\s+/g,' ').slice(0,105),code:v?.error?.code}
 },yt);
}
async function playback(pair,yt=true){
 const snap=async()=>Promise.all(pair.map(p=>read(p,yt)));
 const end=Date.now()+10000;
 let last;
 while(Date.now()<end){
   last=await snap();
   if(last.every(x=>x.state>=2&&x.width>0&&!x.paused&&x.pos>.3&&x.duration>15&&!x.ad))return last;
   if(last.some(x=>x.code||x.err&&/sign in|unavailable|blocked|error|confirm|restricted/i.test(x.err)))break;
   await sleep(450);
 }
 log('player diagnostics',last?.map(({pos,paused,width,err,state,code,ad})=>({pos,paused,width,err:safe(err),state,code,ad})));
 throw Error('Playback did not start in both sessions');
}
async function exercise(pair,yt){
 const results=[];
 const sample=async()=>Promise.all(pair.map(f=>read(f,yt)));
 const [host]=pair;
 async function pauseResume(){
   if(!yt)return host.locator('.mh-watch-hit').click();
   await host.locator('video.html5-main-video').hover();
   await host.locator('.ytp-play-button').first().click({timeout:7000});
 }
 const start=await playback(pair,yt);
 log('decoded',start.map(v=>[v.width,v.pos,v.duration]));
 await sleep(2200);
 async function test(label,act,match){
   const initial=await sample();
   const seen=[0,0];const begin=Date.now();await act();
   let states;
   while(Date.now()-begin<9000){
     states=await sample();
     for(const i of [0,1])if(!seen[i]&&!states[i].ad&&match(states[i],initial[i]))seen[i]=states[i].at;
     if(seen.every(Boolean))break;
     await sleep(65);
   }
   await sleep(2000);
   const [a,b]=await sample();
   const pos=v=>v.pos+(v.paused?0:(Math.max(a.at,b.at)-v.at)*v.rate/1000);
   const diff=Math.round(1000*Math.abs(pos(a)-pos(b)));
   const ok=seen.every(Boolean)&&a.paused===b.paused&&match(a,initial[0])&&match(b,initial[1])&&diff<400;
   const row={label,ok,observedLagMs:seen.every(Boolean)?seen[1]-seen[0]:null,positions:[a.pos,b.pos],paused:[a.paused,b.paused],driftMs:diff};
   results.push(row);log(yt?'YouTube':'MP4',row);
 }
 await test('pause',pauseResume,x=>x.paused&&!x.ended);
 await test('resume',pauseResume,x=>!x.paused&&x.state>=2);
 const duration=start[0].duration;
 const fraction=Math.min(.6,Math.max(.25,28/duration));
 const at=duration*fraction;
 await test('seek',async()=>{
   if(yt)await host.locator('video.html5-main-video').hover();
   else await host.locator('.mh-watch-hit').hover();
   const bar=host.locator(yt?'.ytp-progress-bar':'.mh-watch-time').first();
   const rect=await bar.boundingBox();check(rect&&rect.width>50,'Missing progress control');
   await bar.click({position:{x:rect.width*fraction,y:rect.height/2},timeout:6500});
 },(x,prev)=>x.pos>=at-2&&x.pos<at+15&&Math.abs(x.pos-prev.pos)>5&&!x.ended);
 return results.every(x=>x.ok);
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
 headless:process.env.LOCAL_VISIBLE!=='1',args:['--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 let pages;
 try{
   pages=await makeRoom(browser);
   const [host,guest]=pages;
   let ytOK=false;
   const id="aqz-KE-bpKQ";
   try{
     await movie(host,'https://www.youtube.com/watch?v='+id);
     await Promise.all(pages.map(p=>p.locator('.mh-player iframe[src*="/embed/'+id+'"]').waitFor()));
     log('youtube embed',{id,both:true});
     await sleep(2400);
     const frames=await Promise.all(pages.map(p=>ytFrame(p,id)));
     await sleep(3700);
     const probe=async(tag)=>{
       for(let k=0;k<2;k++){
         const detail=await frames[k].evaluate(()=>({
           text:(document.body.innerText||'').replace(/\\s+/g,' ').slice(0,240),
           state:document.querySelector('.html5-video-player')?.className?.slice(0,150),
           play:document.querySelector('.ytp-play-button')?.title,
           width:document.querySelector('video')?.videoWidth
         }));
         log(tag+' '+k,{...detail,info:await pages[k].evaluate(()=>window.reportYT)});
       }
     };
     await probe("pre-play");
     for(const f of frames){
       const v=await read(f);
       if(v.paused&&!v.width){
         const b=f.locator('.ytp-large-play-button:visible, .ytp-play-button:visible').first();
         if(await b.isVisible())await b.click({timeout:3500}).catch(()=>{});
       }
     }
     await sleep(3800);
     await probe("post-play");
     ytOK=await exercise(frames,true);
   }catch(e){log('YouTube unavailable',safe(e.message))}
   log('after YouTube',counts);
   if(!ytOK&&process.env.CONTROL_FILE){
     // Independent diagnostic only. Never count a file test as YouTube.
     try{
       await movie(host,'https://media.w3.org/2010/05/sintel/trailer.mp4');
       await Promise.all(pages.map(p=>p.locator('.mh-player video').waitFor()));
       log('separate direct file control',await exercise(pages,false));
     }catch(e){log('control unavailable',safe(e.message))}
   }
   log('final signaling counts',counts);
   check(ytOK&&counts[1]['in-wp-sync']>0,'YouTube E2E not confirmed');
   log('RESULT','PASS YouTube, actual Supabase Realtime');
 }finally{
   if(pages){
     for(const p of pages.slice().reverse()){
       try{await dock(p,true);await p.locator('.mh-leave').first().click({timeout:2500})}catch{}
       await p.context().close().catch(()=>{});
     }
   }
   await browser.close();
 }
})().catch(e=>{log('failure',safe(e.message));process.exitCode=1});