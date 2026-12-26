// Run against the checkout's local static server. Never contact a real room.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { walk } from '../assets/marvel-hall.js'

for (const sign of [-1, 1]) {
  const p={x:0,z:10.7}
  walk(p,sign*10,0)
  assert(Math.abs(p.x)<.75,'cannot enter a seat from the aisle')
  walk(p,0,-.95)
  walk(p,sign*12,0)
  assert(Math.abs(p.x)>7.5 && Math.abs(p.x)<7.9,'cross the row gap and stop at the wall')
  walk(p,-sign*4,0)
  walk(p,0,10)
  assert(p.z<10,'cannot pass through a seat back')
  walk(p,-p.x,0)
  walk(p,0,-30)
  assert(p.z>1 && p.z<1.5,'stop before the screen')
  walk(p,0,30)
  assert(p.z>18 && p.z<18.7,'reach the rear concourse and stop at the wall')
  const inside={x:sign*3,z:8.8}
  walk(inside,0,-1)
  assert(Math.abs(inside.z-8.8)>.76,'walk out of a row after starting inside it')
}
console.log('PASS: both aisles, row gaps, front and rear bounds, never trapped in a row')

const base=process.env.QA_BASE||'http://127.0.0.1:5173'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium'})
console.log('Testing',browser.version())
const errors=[]
async function check(mobile){
  const page=await browser.newPage({
    viewport:mobile?{width:390,height:844}:{width:1366,height:850},
    isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'
  })
  page.setDefaultTimeout(12000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('https://**/*',r=>r.request().url().startsWith('https://api.themoviedb.org/')
    ? r.fulfill({json:{results:[]}}) : r.abort())
  let sockets=0
  await page.routeWebSocket(/supabase/,ws=>{sockets++;ws.close()})
  let down=true
  if(!mobile) await page.route('**/marvel-hall.js*',r=>down?r.abort():r.continue())
  else{
    // The engine is held back until the light atlas has been asked for as well.
    const atlas=page.waitForRequest(/marvel-hall-light/,{timeout:5000}).catch(()=>errors.push('the light atlas waits for the engine'))
    await page.route('**/marvel-hall.js*',async r=>{await atlas;await r.continue()},{times:1})
  }
  await page.addInitScript(()=>{
    window.draws=0
    const proto=WebGLRenderingContext.prototype
    const draw=proto.drawElements
    proto.drawElements=function(...args){
      if(this.canvas.closest('.mh-hall'))window.draws++
      return draw.apply(this,args)
    }
  })
  await page.goto(base+'/')
  await page.locator('button[title*="Rạp chiếu 3D"]').first().click()
  const dialog=page.locator('[role=dialog]')
  assert.equal(await dialog.locator('input,select').count(),0)
  const marvel=dialog.getByRole('button',{name:'Marvel',exact:true})
  const asked=[]
  if(!mobile){
    page.on('request',r=>{if(r.url().includes('/marvel-hall'))asked.push(r.url())})
    await dialog.getByRole('button',{name:/^T1/}).hover();await page.waitForTimeout(200)
    assert.deepEqual(asked,[],'pointing at T1 loads nothing of the Marvel hall')
    await marvel.hover();await page.waitForTimeout(400)
    assert(asked.some(u=>u.includes('marvel-hall.js'))&&asked.some(u=>u.includes('marvel-hall-light')),'the hall is made ready while the pointer is on its card')
  }
  await marvel.click()
  if(!mobile){
    const engine=()=>asked.filter(u=>u.includes('marvel-hall.js')).length
    await page.locator('.mh-notice button').waitFor()
    assert.equal(engine(),2,'a download that failed under the pointer is tried again at the click')
    down=false;await page.locator('.mh-notice button').click()
  }
  await page.locator('.app-main-pane').waitFor({state:'detached'})
  const canvas=page.locator('.mh-hall[data-state=ready] canvas')
  await canvas.waitFor()
  await page.waitForFunction(()=>window.draws>=2)
  await page.locator('.mh-idle').waitFor()
  assert.equal(await page.locator('.mh-hall canvas').count(),1)
  const plane=page.locator('.mh-plane')
  const transform=()=>plane.evaluate(el=>el.style.transform)
  const initial=await transform()
  assert(initial.startsWith('matrix3d'))
  const rect=await plane.boundingBox(),hall=await canvas.boundingBox()
  assert(rect.x>=hall.x && rect.y>=hall.y && rect.x+rect.width<=hall.x+hall.width)
  assert(rect.y+rect.height<=hall.y+hall.height && hall.y>=0)
  const solo=page.locator('.mh-solo')
  const film=solo.locator('.mh-film')
  const action=label=>solo.getByRole('button',{name:label,exact:true}).click()
  const ensurePanel=async()=>{if(await film.getAttribute('aria-expanded')==='false')await film.click()}
  // Standing leaves you beside the chair; the centre aisle is one tap away.
  const home=async()=>{
    await ensurePanel()
    await action('Về lối giữa')
    await page.waitForFunction(t=>document.querySelector('.mh-plane').style.transform===t,initial)
  }
  assert.equal(await solo.locator('button:visible').count(),mobile?2:1)
  assert.equal(await dialog.locator('.mh-panel,.mh-tab,input,select').count(),0)
  assert(hall.width>=page.viewportSize().width-2 && hall.height>=page.viewportSize().height-2)
  await ensurePanel()
  assert.equal(await dialog.getByText(/PHÁT PHIM|KHÁN GIẢ|CỔ VŨ|Đếm ngược|Hàng đợi|MCU-/).count(),0)
  for (const mode of ['close','wide','walk']) {
    const previous=await transform()
    await action('Góc máy')
    await page.waitForFunction(t=>document.querySelector('.mh-plane').style.transform!==t,previous)
    const r=await plane.boundingBox()
    assert(r.x>=hall.x && r.y>=hall.y && r.x+r.width<=hall.x+hall.width && r.y+r.height<=hall.y+hall.height,mode+' screen fits')
  }
  await action('Về lối giữa')
  await page.waitForFunction(t=>document.querySelector('.mh-plane').style.transform===t,initial)
  if(mobile){
    await solo.getByRole('button',{name:'Ngồi ghế gần nhất'}).click()
    await page.locator('.mh-solo[data-seat="F05"]').waitFor()
    await solo.getByRole('button',{name:'Đứng dậy khỏi ghế'}).click()
    await page.locator('.mh-solo[data-seat=""]').waitFor()
    await home()
  }else{
    assert.equal(await solo.locator('.mh-seat-action').isVisible(),false)
  }
  if(!mobile){
    await page.mouse.click(570,600)
    await page.locator('.mh-solo[data-seat="D05"]').waitFor()
    await page.keyboard.press('f')
    await page.locator('.mh-solo[data-seat=""]').waitFor()
    await home()
  }
  if(mobile){
    await ensurePanel()
    await action('Ngồi')
  }else await page.keyboard.press('f')
  await page.locator('.mh-solo[data-seat="F05"]').waitFor()
  await page.waitForFunction(()=>{
    const now=document.querySelector('.mh-plane').style.transform,same=now===window.last;window.last=now;return same
  },null,{polling:200})
  const seated=await transform()
  assert.notEqual(seated,initial)
  await page.keyboard.down('w')
  await page.waitForTimeout(180)
  await page.keyboard.up('w')
  assert.equal(await transform(),seated,'remain seated while moving')
  if(mobile){
    await ensurePanel()
    await action('Đứng dậy · F05')
  }else await page.keyboard.press('f')
  await page.locator('.mh-solo[data-seat=""]').waitFor()
  await home()
  if(mobile){
    const session=await page.context().newCDPSession(page)
    const touch=(type,x,y)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]})
    const stick=await page.locator('.mh-stick').boundingBox()
    await touch('touchStart',stick.x+44,stick.y+15)
    await page.waitForTimeout(500)
    await touch('touchEnd')
    assert.notEqual(await transform(),initial)
    const moved=await transform()
    await touch('touchStart',110,350)
    await touch('touchMove',210,375)
    await touch('touchEnd')
    await page.waitForTimeout(350)
    assert.notEqual(await transform(),moved)
  }else{
    await ensurePanel()
    await page.locator('.mh-dock form input').fill('wasdfv')
    await page.keyboard.press('w')
    assert.equal(await transform(),initial)
    await page.keyboard.press('f')
    assert.equal(await solo.getAttribute('data-seat'),'')
    await page.keyboard.press('v')
    assert.equal(await page.locator('.mh-hall').getAttribute('data-focus'),'false')
    await film.click()
    await page.keyboard.down('w')
    await page.waitForTimeout(750)
    await page.keyboard.up('w')
    assert.notEqual(await transform(),initial)
    const moved=await transform()
    await page.mouse.move(200,400)
    await page.mouse.down()
    await page.mouse.move(375,430,{steps:4})
    await page.mouse.up()
    await page.waitForTimeout(350)
    assert.notEqual(await transform(),moved)
  }
  await ensurePanel()
  await action('Về lối giữa')
  await page.waitForFunction(t=>document.querySelector('.mh-plane').style.transform===t,initial)
  await ensurePanel()
  await action('Tắt đèn')
  assert.equal(await solo.getAttribute('data-lights'),'off')
  await action('Bật đèn')
  if(mobile)await action('Phóng to')
  else await page.keyboard.press('v')
  await page.locator('.mh-hall[data-focus=true]').waitFor()
  await page.waitForFunction(()=>{const c=document.querySelector('.mh-hall canvas');return c.width===1&&c.height===1})
  if(mobile){await ensurePanel();await action('Thu nhỏ')}
  else await page.keyboard.press('v')
  await canvas.waitFor()
  await page.waitForTimeout(500)
  const count=await page.evaluate(()=>window.draws)
  await page.waitForTimeout(650)
  assert.equal(await page.evaluate(()=>window.draws),count,'no idle draw loop')
  assert.equal(await canvas.evaluate(c=>c.getContext('webgl').getError()),0)
  await canvas.evaluate(c=>{window.gpu=c.getContext('webgl')})
  await ensurePanel()
  await action('Rời rạp')
  await page.locator('.app-main-pane').waitFor({state:'attached'})
  assert.equal(sockets,0,'solo cinema must not open Supabase Realtime')
  await page.waitForFunction(()=>window.gpu.isContextLost())
  await dialog.locator('button',{hasText:'T1 Esports'}).click()
  await dialog.locator('button',{hasText:/Tạo phòng T1-/}).click()
  await page.locator('.t1-auditorium').waitFor()
  assert.equal(await page.locator('.mh-hall').count(),0)
  assert.equal(await page.locator('.t1-vip-seat').count(),50)
  await page.close()
  console.log('PASS:',mobile?'touch':'keyboard, mouse and load retry','direct entry, projection, sit/stand, lights, fullscreen, reset, idle, GPU cleanup and T1')
}
// The network drops for a moment while the pointer is on the card. The click must not reuse the hall without its light.
async function blip(){
  const page=await browser.newPage(),asked=[]
  page.setDefaultTimeout(12000);page.on('pageerror',e=>errors.push(e.message))
  await page.route('https://**/*',r=>r.request().url().startsWith('https://api.themoviedb.org/')?r.fulfill({json:{results:[]}}):r.abort())
  page.on('request',r=>{if(r.url().includes('/marvel-hall-light'))asked.push(r.url())})
  await page.route('**/marvel-hall-light*',r=>r.abort(),{times:1})
  await page.goto(base+'/');await page.locator('button[title*="Rạp chiếu 3D"]').first().click()
  const marvel=page.locator('[role=dialog]').getByRole('button',{name:'Marvel',exact:true})
  await marvel.hover();await page.waitForTimeout(600);assert.equal(asked.length,1)
  await marvel.click();await page.locator('.mh-hall[data-state=ready]').waitFor()
  assert.equal(asked.length,2,'light that failed under the pointer is asked for again at the click')
  await page.close();console.log('PASS: light that failed under the pointer is loaded at the click')
}
try {
  await check(false)
  await check(true)
  await blip()
  assert.deepEqual(errors,[])
} finally {await browser.close()}
