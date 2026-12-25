// Drives the hall engine alone, against the same static server as marvel-hall-qa.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const base=process.env.QA_BASE||'http://127.0.0.1:5173'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium'})
const errors=[]
async function open(webgl,options={}){
  const page=await(await browser.newContext({viewport:{width:900,height:600},...options})).newPage()
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(base+'/version.json')
  await page.evaluate(async({webgl,base})=>{
    document.body.innerHTML='<section style="position:fixed;inset:0"><div id=s style="position:absolute;width:960px;height:540px;transform-origin:0 0"></div><canvas id=c style="width:100%;height:100%"></canvas><div id=j><span></span></div></section>'
    window.roots=[];window.lamps=[];window.frames=0
    const P=WebGLRenderingContext.prototype,clear=P.clear,four=P.uniform4fv,mat=P.uniformMatrix4fv
    P.clear=function(...a){frames++;return clear.apply(this,a)}
    P.uniform4fv=function(l,v){if(v.length===168)roots.push(v[3]);return four.call(this,l,v)}
    P.uniformMatrix4fv=function(l,t,m){lamps.push(m[0]);return mat.call(this,l,t,m)}
    if(!webgl){const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl'?null:get.call(this,k,...a)}}
    // Resizing a canvas wipes it, so a frame has to follow.
    const W=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width');window.wiped=-1
    Object.defineProperty(c,'width',{get(){return W.get.call(c)},set(v){wiped=frames;W.set.call(c,v)}})
    const {startHall,loadLight}=await import(base+'/assets/marvel-hall.js'),light=await loadLight(fetch(base+'/assets/marvel-hall-light.webp').then(r=>r.blob()))
    window.failed=0;window.seat='';window.missing=await loadLight(fetch(base+'/assets/none.webp').then(r=>r.blob()))
    window.hall=startHall(c,s,j,()=>failed++,id=>{seat=id},id=>id!=='F05',false,light)
  },{webgl,base})
  await page.waitForTimeout(600)
  return page
}
try{
  const page=await open(true)
  const quiet=async what=>{const n=await page.evaluate(()=>frames);await page.waitForTimeout(500);assert.equal(await page.evaluate(()=>frames),n,'no frames while idle after '+what)}
  assert.deepEqual(await page.evaluate(()=>[c.dataset.renderer,c.dataset.light,missing]),['WebGL','baked',null])
  await quiet('opening')
  // Friends glide between packets, take the short way round and then rest.
  const peer=(x,facing,seat=false)=>({id:'an',x,z:12,facing,step:0,gait:1,seat,remote:true})
  await page.evaluate(q=>hall.setPeers([q]),peer(-.5,3.1))
  await page.waitForTimeout(300)
  await page.evaluate(()=>{roots.length=0})
  await page.evaluate(q=>hall.setPeers([q]),peer(.5,-3.1))
  await page.waitForTimeout(900)
  // Every frame writes our own body first, then the friend.
  const track=await page.evaluate(()=>roots.filter((_,i)=>i%2))
  const steps=track.slice(1).map((x,i)=>x-track[i])
  assert(track.length>8,'friend motion is drawn on many frames: '+track.length)
  assert(Math.max(...steps.map(Math.abs))<.4&&Math.abs(track.at(-1)-.5)<.05,'friend moves smoothly to the last position')
  await quiet('a friend stops')
  const before=await page.evaluate(()=>frames)
  await page.evaluate(q=>{for(let i=0;i<50;i++)hall.setPeers([q])},peer(.5,-3.1))
  await page.waitForTimeout(200)
  assert.equal(await page.evaluate(()=>frames),before,'repeated keepalives draw nothing')
  await page.evaluate(()=>hall.setPeers([]))
  assert.equal(await page.evaluate(()=>c.dataset.peers),'0')
  // Sitting is one continuous motion and skips the taken seat.
  const glide=await page.evaluate(async()=>{
    const list=[];hall.toggleSeat()
    for(const end=performance.now()+1300;performance.now()<end;){list.push(s.style.transform);await new Promise(requestAnimationFrame)}
    return {different:new Set(list).size,seat}
  })
  assert.equal(glide.seat,'F06')
  assert(glide.different>15,'sitting passes through intermediate views')
  await quiet('sitting down')
  // Standing up, a mouse move before the next frame, and a change of mind.
  const jump=await page.evaluate(async()=>{
    const at=()=>s.style.transform.match(/-?[\d.e-]+/g).slice(1).map(Number),key=()=>dispatchEvent(new KeyboardEvent('keydown',{code:'KeyF'})),wait=ms=>new Promise(r=>setTimeout(r,ms))
    key();c.parentElement.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:400,clientY:300,bubbles:true}));await wait(350)
    let old=at(),most=0,end=performance.now()+1300,again=false
    while(performance.now()<end){await new Promise(requestAnimationFrame);const now=at();most=Math.max(most,Math.abs(now[14]-old[14])/900);old=now;if(!again){again=true;key()}}
    return {most,seat}
  })
  assert(jump.seat==='F06'&&jump.most<.6,'changing your mind keeps the camera steady: '+JSON.stringify(jump))
  // Rapid play and pause never adds a second colour sampling loop.
  const samples=await page.evaluate(async()=>{
    const v=document.createElement('video'),d=document.createElement('canvas'),x=d.getContext('2d');v.muted=true;v.srcObject=d.captureStream(20);s.append(v)
    const paint=setInterval(()=>{x.fillStyle='#'+(Math.random()*4096|0).toString(16).padStart(3,'0');x.fillRect(0,0,300,150)},40);await v.play()
    // Reading pixels back on the main thread would freeze the film for tens of milliseconds.
    window.reads=0;const get=CanvasRenderingContext2D.prototype.getImageData;CanvasRenderingContext2D.prototype.getImageData=function(...a){reads++;return get.apply(this,a)}
    const real=createImageBitmap;let n=0;window.createImageBitmap=async(...a)=>{n++;await new Promise(r=>setTimeout(r,25));return real(...a)}
    for(let i=0;i<5;i++){hall.update(false,0,true);await new Promise(r=>setTimeout(r,5));hall.update(false,0,false)}
    hall.update(false,0,true);await new Promise(r=>setTimeout(r,60));n=0;await new Promise(r=>setTimeout(r,1200));clearInterval(paint);hall.update(false,1,false);v.remove();return n
  })
  assert(samples>=2&&samples<=6,'one sampling loop: '+samples)
  assert.equal(await page.evaluate(()=>reads),0,'colours are read in the worker')
  await page.waitForTimeout(3000)
  // Film light fades in; the lamps fade out and come back.
  for(const [house,film] of [[0,true],[1,false]]){
    const fade=await page.evaluate(async([h,f])=>{lamps.length=0;hall.update(false,h,f);await new Promise(r=>setTimeout(r,3200));return lamps},[house,film])
    assert(fade.length>10&&fade.length<130,'lamps change gradually, near 30 frames a second: '+fade.length)
    assert(Math.abs(fade.at(-1)-fade[0])>1&&fade.slice(1).every((v,i)=>Math.abs(v-fade[i])<.7),'no sudden jump in brightness')
    await quiet('a light change')
  }
  // Quality levels only change the 3D framebuffer.
  const width=async level=>{await page.evaluate(l=>hall.tune(l,1),level);await page.waitForTimeout(150);return page.evaluate(()=>c.width)}
  assert(await width('low')<await width('high'))
  await page.evaluate(()=>{hall.reset();hall.dispose()})
  const end=await page.evaluate(()=>frames)
  await page.waitForTimeout(400)
  assert.deepEqual(await page.evaluate(()=>[frames,failed]),[end,0],'nothing runs after leaving')
  // A phone changes resolution when it stops: the hall must be drawn again.
  const phone=await open(true,{viewport:{width:600,height:800},deviceScaleFactor:1.25,isMobile:true,hasTouch:true})
  const walked=await phone.evaluate(async()=>{
    const key=t=>dispatchEvent(new KeyboardEvent(t,{code:'KeyW'})),wait=ms=>new Promise(r=>setTimeout(r,ms)),first=wiped
    key('keydown');await wait(400);key('keyup');await wait(1200);return {resized:wiped>first,drawn:frames>wiped}
  })
  assert.deepEqual(walked,{resized:true,drawn:true},'no blank hall after walking')
  // Same room without WebGL, also after a walk.
  const cpu=await open(false)
  await cpu.evaluate(async()=>{
    const key=t=>dispatchEvent(new KeyboardEvent(t,{code:'KeyW'})),wait=ms=>new Promise(r=>setTimeout(r,ms))
    key('keydown');await wait(400);key('keyup');await wait(1500)
  })
  const picture=await cpu.evaluate(()=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)n+=d[i]+d[i+1]+d[i+2]>30;return {renderer:c.dataset.renderer,share:n/(d.length/4),failed}})
  assert.equal(picture.renderer,'CPU');assert.equal(picture.failed,0);assert(picture.share>.3,'CPU view shows the lit hall')
  assert.deepEqual(errors,[])
  console.log('PASS friend interpolation, sit/stand glide, light fades, idle silence, quality levels, cleanup and CPU fallback')
}finally{await browser.close()}
