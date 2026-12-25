// Use a local WebM with video and audio, no network media, no Supabase.
// Isolated Chrome automatically accepts just the uniquely titled test source tab.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import {randomUUID} from 'node:crypto'
import {chromium} from 'playwright-core'

assert(process.argv[2],'Supply the path to a short WebM with audio (see tests/README.md)')
const media=fs.readFileSync(process.argv[2])
const server=http.createServer((req,res)=>{
  if(req.url!='/movie.webm')return res.writeHead(404).end()
  const start=Number(req.headers.range?.match(/^bytes=(\d+)-/)?.[1]||0)
  res.writeHead(206,{'Content-Type':'video/webm','Accept-Ranges':'bytes',
    'Content-Range':'bytes '+start+'-'+(media.length-1)+'/'+media.length,
    'Content-Length':media.length-start,'Access-Control-Allow-Origin':'*'})
  res.end(media.subarray(start))
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const url='http://127.0.0.1:'+server.address().port+'/movie.webm'
const title='MarvelQA-'+randomUUID()
let browser
try {
  browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',
    args:['--disable-webgl','--auto-select-tab-capture-source-by-title='+title,'--autoplay-policy=no-user-gesture-required']})
  const ctx=await browser.newContext({viewport:{width:1366,height:850}})
  const src=await ctx.newPage()
  await src.setContent('<title>'+title+'</title><video autoplay loop src="'+url+'"></video>')
  await src.waitForFunction(()=>document.querySelector('video').currentTime>.1)
  const page=await ctx.newPage(), errors=[]
  page.setDefaultTimeout(12000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('https://**/*',r=>r.abort())
  await page.routeWebSocket(/supabase/,ws=>{errors.push('Unexpected room connection');ws.close()})
  await page.addInitScript(url=>localStorage.setItem('wp_fav_src_v1',JSON.stringify([{label:'Local test',url}])),url)
  await page.goto((process.env.QA_BASE||'http://127.0.0.1:5173')+'/?cinema=marvel')
  const solo=page.locator('.mh-solo')
  const film=solo.locator('.mh-film')
  const dock=solo.locator('.mh-dock')
  const open=async()=>{if(!await dock.isVisible())await film.click()}
  const action=async name=>{await open();await dock.getByRole('button',{name,exact:true}).click()}
  const video=solo.locator('.mh-player video')
  const ready=()=>page.waitForFunction(()=>{
    const v=document.querySelector('.mh-player video')
    return v&&v.videoWidth>0&&v.currentTime>.6&&!v.paused
  })
  const verify=async live=>{
    await ready()
    await dock.waitFor({state:'detached'})
    assert.equal(await solo.getAttribute('data-lights'),'off')
    const before=await video.evaluate(v=>{
      window.original=v;window.stream=v.srcObject
      return {time:v.currentTime,audio:v.webkitAudioDecodedByteCount,tracks:v.srcObject?.getTracks().map(t=>t.kind).sort(),
        surface:v.srcObject?.getVideoTracks()[0].getSettings().displaySurface}
    })
    if(live){
      assert.deepEqual(before.tracks,['audio','video'])
      assert.equal(before.surface,'browser')
    }else assert(before.audio>0)
    await action('Bật đèn')
    assert.equal(await solo.getAttribute('data-lights'),'on')
    await action('Góc máy')
    await film.click()
    await page.keyboard.press('f')
    await solo.locator('.mh-hall').waitFor()
    assert(await solo.getAttribute('data-seat'))
    await page.keyboard.press('f')
    await action('Phóng to')
    await page.locator('.mh-hall[data-focus=true]').waitFor()
    await action('Thu nhỏ')
    await page.locator('.mh-hall[data-focus=false]').waitFor()
    await page.waitForFunction(t=>window.original.currentTime>t+.25,before.time)
    assert(await video.evaluate(v=>v===window.original&&v.srcObject===window.stream&&!v.paused))
    if(!live)assert(await video.evaluate(v=>v.webkitAudioDecodedByteCount)>before.audio)
    await action('Tạm dừng')
    await page.waitForFunction(()=>window.original.paused)
    await action('Phóng to')
    await action('Thu nhỏ')
    assert(await video.evaluate(v=>v.paused),'fullscreen must preserve paused playback')
    await action('Phát tiếp')
    await ready()
    assert.equal(await solo.getAttribute('data-lights'),'on')
    await action(live?'Dừng chiếu':'Dừng phát')
    await solo.locator('.mh-idle').waitFor()
    if(live)assert(await page.evaluate(()=>window.stream.getTracks().every(t=>t.readyState==='ended')))
    console.log('PASS',live?'Chrome tab video and audio tracks':'WebM playback with decoded audio',
      'lights, camera, seating, panel, fullscreen, same player, pause, resume and stop')
  }
  await page.locator('.mh-hall[data-state=ready]').waitFor()
  await open()
  await dock.locator('form input').fill('bad url')
  await action('Phát')
  await dock.locator('[role=alert]').waitFor()
  assert.equal(await video.count(),0)
  assert.equal(await solo.getAttribute('data-lights'),'on')
  await dock.getByLabel('Chọn nguồn phim yêu thích').selectOption(url)
  assert.equal(await dock.locator('form input').inputValue(),url)
  await action('Phát')
  await verify(false)
  await action('Live Tab / Màn hình')
  await verify(true)
  await action('Rời rạp')
  await page.locator('.mh-choose').waitFor()
  assert.deepEqual(errors,[])
}finally{
  await browser?.close()
  server.close()
}
