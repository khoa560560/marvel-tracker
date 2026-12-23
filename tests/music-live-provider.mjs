// Real provider integration; no YT fixture and no downloading/extraction.
// Start the isolated web server, then run in a fresh Chrome session.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {catalog} from '../assets/music-library.js'
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--disable-webgl']})
const p=await b.newPage({viewport:{width:1366,height:900}})
p.setDefaultTimeout(12000)
const results=[]
p.on('pageerror',e=>console.log('PAGE ERROR',e.message))
p.on('requestfailed',r=>{if(/youtube\.com|googlevideo\.com/.test(r.url()))console.log('PROVIDER REQUEST FAILED',new URL(r.url()).hostname,r.failure()?.errorText)})
try{
  await p.route('https://api.themoviedb.org/**',r=>r.fulfill({json:{results:[]}}))
  await p.route('https://*.supabase.co/**',r=>r.abort())
  await p.routeWebSocket(/supabase/,s=>s.close())
  await p.goto(process.env.MUSIC_URL||'http://127.0.0.1:5173/')
  await p.locator('#mm-disc').click()
  await p.locator('.mm-list button').first().waitFor()
  for(const t of catalog){
    const disc=p.locator('#mm-disc'),status=p.locator('.mm-now [role=status]')
    // Selection is an actual click on the public app UI. The embed stays visible.
    await p.locator('[data-track="'+t.id+'"]').click()
    let verified=false
    try{
      await p.waitForFunction(()=>document.querySelector('#mm-disc').classList.contains('mm-playing')||
        !document.querySelector('.mm-now [role=status]').hidden&&
        /chưa khả dụng|không cho phát nhúng|Không kết nối|Mở rộng|Bấm phát trên video/.test(document.querySelector('.mm-now [role=status]').textContent),{},{timeout:23000})
      if(!(await disc.evaluate(n=>n.classList.contains('mm-playing')))&&
         /Bấm phát trên video/.test(await status.textContent())){
        // When Chrome requires a second gesture, the app exposes its regular play button.
        await p.locator('[data-action=play]').click()
        await p.locator('#mm-disc.mm-playing').waitFor({timeout:12000})
      }
      verified=await disc.evaluate(n=>n.classList.contains('mm-playing'))
    }catch{}
    if(verified){
      const box=await p.locator('.mm-screen iframe').boundingBox()
      assert(box&&box.width>=200&&box.height>=200,'provider viewport is too small')
      // Provider state, not a fabricated timer, drives animation. Pause promptly.
      await p.locator('[data-action=play]').click()
      await p.locator('#mm-disc:not(.mm-playing)').waitFor()
      results.push({id:t.id,title:t.title,status:'PASS'})
      console.log('PASS real visible YouTube playback + pause',t.id,t.title,t.publisher)
    }else{
      const message=await status.textContent().catch(()=>null)
      const code=await status.getAttribute('data-provider-error')
      results.push({id:t.id,title:t.title,status:'BLOCKED',code,message})
      console.log('BLOCKED provider playback',t.id,t.title,'code='+code,message)
      const fallback=status.locator('a')
      assert.equal(await fallback.getAttribute('href'),'https://www.youtube.com/watch?v='+t.id)
      assert.equal(await p.locator('.mm-screen iframe').count(),0)
    }
  }
  console.log('Live source playback result',JSON.stringify(results))
  assert.equal(results.filter(r=>r.status==='PASS').length,catalog.length,'One or more providers did not play in the test environment')
}finally{await b.close()}
