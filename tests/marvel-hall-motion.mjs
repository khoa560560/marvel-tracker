// Drives the hall engine alone, against the same static server as marvel-hall-qa.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const base=process.env.QA_BASE||'http://127.0.0.1:5173'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium'})
const errors=[]
async function open(webgl){
  const page=await browser.newPage({viewport:{width:900,height:600}})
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
    const {startHall,loadLight}=await import(base+'/assets/marvel-hall.js'),light=await loadLight(base+'/assets/marvel-hall-light.webp')
    window.failed=0;window.seat='';window.missing=await loadLight(base+'/assets/none.webp')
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
  // Film light fades in; the lamps fade out and come back.
  for(const [house,film] of [[0,true],[1,false]]){
    const fade=await page.evaluate(async([h,f])=>{lamps.length=0;hall.update(false,h,f);await new Promise(r=>setTimeout(r,3200));return lamps},[house,film])
    assert(fade.length>10,'lamps change gradually')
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
  // Same room without WebGL.
  const cpu=await open(false)
  const picture=await cpu.evaluate(()=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)n+=d[i]+d[i+1]+d[i+2]>30;return {renderer:c.dataset.renderer,share:n/(d.length/4),failed}})
  assert.equal(picture.renderer,'CPU');assert.equal(picture.failed,0);assert(picture.share>.3,'CPU view shows the lit hall')
  assert.deepEqual(errors,[])
  console.log('PASS friend interpolation, sit/stand glide, light fades, idle silence, quality levels, cleanup and CPU fallback')
}finally{await browser.close()}
