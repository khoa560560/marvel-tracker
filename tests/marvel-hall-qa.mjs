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
  assert(Math.abs(p.x)>6 && Math.abs(p.x)<7,'cross the row gap and stop at the wall')
  walk(p,-sign*4,0)
  walk(p,0,10)
  assert(p.z<10,'cannot pass through a seat back')
  walk(p,-p.x,0)
  walk(p,0,-30)
  assert(p.z>1 && p.z<1.5,'stop before the screen')
  walk(p,0,30)
  assert(p.z>14 && p.z<16,'stay inside the rear wall')
}
console.log('PASS: both aisles, row gaps, front and rear bounds')

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium'})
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
  await page.routeWebSocket(/supabase/,ws=>ws.close())
  if(!mobile) await page.route('**/marvel-hall.js',r=>r.abort(),{times:1})
  await page.addInitScript(()=>{
    window.draws=0
    const proto=WebGLRenderingContext.prototype
    const draw=proto.drawArrays
    proto.drawArrays=function(...args){
      if(this.canvas.closest('.mh-hall'))window.draws++
      return draw.apply(this,args)
    }
  })
  await page.goto('http://127.0.0.1:5173/')
  await page.locator('button[title*="Rạp chiếu 3D"]').first().click()
  const dialog=page.locator('[role=dialog]')
  await dialog.locator('button',{hasText:/Tạo phòng MCU-/}).click()
  if(!mobile) await page.locator('.mh-notice button').click()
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
  assert(await page.locator('.mh-panel form').isVisible())
  assert.equal(await dialog.locator('input[placeholder="Nhắn cho cả rạp..."]').count(),0)
  assert.equal(await dialog.getByText(/Trò chuyện|Chat rạp/).count(),0)
  assert(hall.width>=page.viewportSize().width-2,'Marvel should use the full width')
  const camera=page.getByRole('button',{name:'Đổi góc máy'})
  for(const mode of ['close','wide','walk']){
    const prev=await transform()
    await camera.click()
    await page.waitForFunction(t=>document.querySelector('.mh-plane').style.transform!==t,prev)
    const r=await plane.boundingBox()
    assert(r.x>=hall.x && r.y>=hall.y && r.x+r.width<=hall.x+hall.width && r.y+r.height<=hall.y+hall.height,mode+' screen fits')
  }
  assert.equal(await transform(),initial)
  await page.locator('.mh-help').click()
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
    await page.locator('.mh-panel input[type=text]').fill('wasd')
    await page.keyboard.press('w')
    assert.equal(await transform(),initial)
    await page.mouse.click(250,450)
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
  await page.locator('.mh-tools button').first().click()
  await page.waitForFunction(t=>document.querySelector('.mh-plane').style.transform===t,initial)
  await page.locator('.mh-tab',{hasText:'KHÁN GIẢ'}).click()
  assert.equal(await page.locator('[aria-label="Đổi ghế"] option').count(),50)
  await page.locator('[aria-label="Đổi ghế"]').selectOption('B02')
  await dialog.getByText(/Phòng MCU-.*Ghế B02/).first().waitFor()
  await page.waitForTimeout(500)
  const count=await page.evaluate(()=>window.draws)
  await page.waitForTimeout(650)
  assert.equal(await page.evaluate(()=>window.draws),count,'no idle draw loop')
  assert.equal(await canvas.evaluate(c=>c.getContext('webgl').getError()),0)
  await canvas.evaluate(c=>{window.gpu=c.getContext('webgl')})
  await dialog.locator('button',{hasText:/Rời phòng/}).click()
  await page.waitForFunction(()=>window.gpu.isContextLost())
  await dialog.locator('button',{hasText:'T1 Esports'}).click()
  await dialog.locator('button',{hasText:/Tạo phòng T1-/}).click()
  await page.locator('.t1-auditorium').waitFor()
  assert.equal(await page.locator('.mh-hall').count(),0)
  assert.equal(await page.locator('.t1-vip-seat').count(),50)
  await page.close()
  console.log('PASS:',mobile?'touch':'keyboard, mouse and load retry','projection, reset, seats, idle, GPU cleanup and T1')
}
try {
  await check(false)
  await check(true)
  assert.deepEqual(errors,[])
} finally {await browser.close()}
