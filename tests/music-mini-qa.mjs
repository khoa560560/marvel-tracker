// Chrome runs the real SPA and native audio decoder. Network-independent.
// Start a web server at 5173 or set MUSIC_URL to a local desktop build.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import {readFile} from 'node:fs/promises'
import { join } from 'node:path'
import { catalog, studio } from '../assets/music-library.js'

const url=process.env.MUSIC_URL||'http://127.0.0.1:5173/'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--disable-webgl']})
const errors=[]
async function check(mobile){
  const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:800},isMobile:mobile,hasTouch:mobile})
  p.setDefaultTimeout(10000)
  p.on('pageerror',e=>errors.push(e.message))
  const requests=[]
  p.on('request',r=>requests.push(r.url()))
  await p.route('https://**/*',r=>r.request().url().includes('api.themoviedb.org')?r.fulfill({json:{results:[]}}):r.abort())
  await p.routeWebSocket(/supabase/,s=>s.close())
  await p.addInitScript(()=>{
    if(window.top!==window)return
    const Native=Audio
    window.players=[]
    window.Audio=class extends Native{
      constructor(...args){super(...args);window.players.push(this)}
    }
    localStorage.setItem('qa-marker','unchanged')
  })
  const $=s=>p.locator(s)
  const disc=$('#mm-disc'),panel=$('#mm-panel'),list=$('.mm-list button')
  const act=s=>$('[data-action="'+s+'"]')
  const choose=id=>$('[data-track="'+id+'"]').click()
  const ready=()=>p.waitForFunction(()=>window.players.at(-1)?.currentTime>.18&&!window.players.at(-1).paused&&
    document.querySelector('#mm-disc').classList.contains('mm-playing'))
  const activeCount=()=>p.evaluate(()=>window.players.filter(a=>a.getAttribute('src')).length)
  const shot=async name=>{
    if(process.env.MUSIC_SHOTS)await p.screenshot({path:join(process.env.MUSIC_SHOTS,'Music-'+name+'.png')})
  }
  await p.goto(url)
  await disc.waitFor()
  assert(!requests.some(s=>/music-.*\.js|youtube/.test(s)))
  assert.equal(await activeCount(),0)
  if(mobile){
    const box=await disc.boundingBox()
    const cdp=await p.context().newCDPSession(p)
    for(const [type,y] of [['touchStart',box.y+20],['touchMove',box.y-90],['touchEnd',0]]){
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:y?[{x:32,y}]:[]})
    }
    assert((await disc.boundingBox()).y<box.y-50)
    assert(!await panel.isVisible())
    await disc.tap()
  }else await disc.click()
  await list.first().waitFor()
  assert.equal(await list.count(),catalog.length+studio.length)
  assert.equal(await activeCount(),0)
  assert(!requests.some(s=>/music-studio|youtube/.test(s)))
  await act('play').click()
  await ready()
  assert.equal(await activeCount(),1)
  assert.equal(await disc.locator('span').evaluate(e=>getComputedStyle(e).animationPlayState),'running')
  await act('like').click()
  await act('shuffle').click()
  await shot(mobile?'mobile':'web')
  await act('shuffle').click()
  await act('add').click()
  const download=p.waitForEvent('download')
  await $('[data-file=export]').click()
  const file=await (await download).path()
  const data=JSON.parse(await readFile(file,'utf8'))
  assert.deepEqual(data,{format:'marvel-music-v1',favorites:['orbit']})
  await act('like').click()
  await act('add').click()
  const importFile=p.waitForEvent('filechooser')
  await $('[data-file=import]').click()
  await (await importFile).setFiles({name:'copy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
  await $('[data-action=like][aria-pressed=true]').waitFor()
  await disc.click()
  const before=await p.evaluate(()=>players[0].currentTime)
  await p.waitForTimeout(350)
  assert(!await panel.isVisible())
  assert(await p.evaluate(t=>players[0].currentTime>t,before))
  if(!mobile)await shot('disc')
  await p.locator('input[placeholder^="Tìm kiếm tên phim"]').first().fill('Iron')
  assert(await p.evaluate(()=>!players[0].paused))
  await disc.click()
  await act('play').click()
  await p.waitForFunction(()=>players[0].paused)
  assert.equal(await disc.locator('span').evaluate(e=>getComputedStyle(e).animationPlayState),'paused')
  await $('.mm-sound input').fill('27')
  assert.equal(await p.evaluate(()=>players[0].volume),.27)
  await $('.mm-time input').fill('9')
  assert.equal(await p.evaluate(()=>Math.round(players[0].currentTime)),9)
  await act('play').click()
  await ready()
  assert.equal(await p.evaluate(()=>players.length),1)
  await act('favorites').click()
  assert.equal(await list.count(),1)
  await act('favorites').click()
  const search=$('.mm-tools input'),film=$('.mm-tools select')
  await search.fill('redbone')
  assert.equal(await list.count(),1)
  assert.match(await list.first().textContent(),/Come and Get Your Love/)
  await film.selectOption('Thor: Ragnarok')
  assert.equal(await list.count(),0)
  await search.fill('')
  assert.match(await list.first().textContent(),/Immigrant Song/)
  await film.selectOption('Nhạc riêng')
  await act('next').click()
  await ready()
  assert.equal(await $('.mm-info h2').textContent(),'Afterglow')
  await act('prev').click()
  await ready()
  assert.equal(await $('.mm-info h2').textContent(),'Neon Orbit')
  await act('shuffle').click()
  await act('next').click()
  await ready()
  assert.notEqual(await $('.mm-info h2').textContent(),'Neon Orbit')
  await act('shuffle').click()
  await choose('dusk')
  await ready()
  await act('repeat').click()
  const n=await p.evaluate(()=>{const a=players.at(-1);a.currentTime=a.duration-.1;return players.length})
  await p.waitForFunction(n=>players.length>n,n)
  await ready()
  assert.equal(await $('.mm-info h2').textContent(),'Midnight Signal')
  assert.equal(await activeCount(),1)
  await act('repeat').click()
  // A local WAV, with a filename that must remain inert text.
  const buf=Buffer.from(await p.evaluate(async()=>Array.from(new Uint8Array(await (await fetch(players.at(-1).src)).arrayBuffer()).subarray(0,88244))))
  buf.writeUInt32LE(buf.length-8,4)
  buf.writeUInt32LE(buf.length-44,40)
  await $('#mm-panel header input[type=file]').setInputFiles({name:'Tester - <b>Local<.wav',mimeType:'audio/wav',buffer:buf})
  await list.first().click()
  await ready()
  assert.equal(await $('.mm-info h2').textContent(),'<b>Local<')
  assert.equal(await $('.mm-info h2 b').count(),0)
  await p.evaluate(()=>{document.documentElement.className='light'})
  assert.equal(await panel.evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 255, 255)')
  await film.selectOption('')
  await choose('orbit')
  await ready()
  if(!mobile)await shot('light')
  await choose('ApXoWvfEYVU')
  await $('.mm-now a').waitFor()
  assert.equal(await activeCount(),0)
  assert(!await disc.evaluate(e=>e.classList.contains('mm-playing')))
  assert.equal(await $('.mm-now a').getAttribute('href'),'https://www.youtube.com/watch?v=ApXoWvfEYVU')
  // Test the adapter contract in isolation. This fixture cannot prove YouTube availability.
  await p.evaluate(()=>{
    window.YT={Player:class {
      constructor(node,{events}){
        this.events=events
        this.node=node
        queueMicrotask(()=>events.onReady({target:this}))
      }
      cueVideoById({videoId}){this.id=videoId;if(videoId==='Eo-KmOd3i7s'){this.events.onError({target:this,data:150});return}this.emit(5)}
      emit(data){this.events.onStateChange({target:this,data})}
      getVideoData(){return this.id==='ApXoWvfEYVU'&&!this.started?{}:{title:'Sunflower',video_id:this.id}}
      setVolume(n){window.fixtureVolume=n}
      getDuration(){return 90}
      getCurrentTime(){return 12}
      playVideo(){this.started=true;this.emit(1)}
      pauseVideo(){this.emit(2)}
      destroy(){this.node.remove();window.released=true}
    }}
  })
  await choose('JQbjS0_ZfJ0')
  await $('.mm-now a').waitFor()
  assert(!await disc.evaluate(e=>e.classList.contains('mm-playing')))
  assert.equal(await $('.mm-now [role=status]').getAttribute('data-provider-error'),'metadata-mismatch')
  await choose('Eo-KmOd3i7s')
  await $('.mm-now a').waitFor()
  assert.equal(await $('.mm-now a').getAttribute('href'),'https://www.youtube.com/watch?v=Eo-KmOd3i7s')
  assert.equal(await $('.mm-now [role=status]').getAttribute('data-provider-error'),'150')
  assert.equal(await $('.mm-screen iframe').count(),0)
  await choose('ApXoWvfEYVU')
  await $('.mm-playing').waitFor()
  assert.equal(await p.evaluate(()=>window.fixtureVolume),27)
  assert((await $('.mm-screen').boundingBox()).height>=200)
  await act('play').click()
  assert(!await disc.evaluate(e=>e.classList.contains('mm-playing')))
  await act('play').click()
  await p.evaluate(()=>{window.released=false})
  await disc.click()
  await p.waitForFunction(()=>window.released)
  assert.equal(await activeCount(),0)
  await disc.click()
  await choose('orbit')
  await ready()
  await p.keyboard.press('Escape')
  await panel.waitFor({state:'hidden'})
  await $('button[title*="Rạp chiếu 3D"]').first().click()
  await disc.waitFor({state:'hidden'})
  assert.equal(await activeCount(),0)
  await p.getByRole('button',{name:'Marvel',exact:true}).click()
  await $('.mh-hall[data-state=ready]').waitFor()
  assert.equal(await activeCount(),0)
  assert(!await disc.isVisible())
  await p.keyboard.press('1')
  await disc.waitFor()
  await disc.click()
  await act('play').waitFor()
  assert.equal(await activeCount(),0)
  await p.reload()
  await disc.click()
  await act('favorites').click()
  assert.equal(await list.count(),1)
  assert.equal(await $('.mm-sound input').inputValue(),'27')
  assert.equal(await p.evaluate(()=>localStorage.getItem('qa-marker')),'unchanged')
  assert.equal(await activeCount(),0)
  console.log('PASS',mobile?'mobile emulation':'desktop viewport',url,'lazy, single audio, transport, repeat/end, shuffle, local file, controls, search, filters, favorites, theme, blocked YouTube, cinema suspend, reload')
  await p.close()
}
async function responsive(){
  for(const [width,height] of [[360,800],[375,812],[390,844],[768,1024],[844,390]]){
    const p=await browser.newPage({viewport:{width,height},isMobile:width<641,hasTouch:width<641})
    p.setDefaultTimeout(10000)
    await p.route('https://**/*',r=>r.abort())
    await p.goto(url)
    const disc=p.locator('#mm-disc'), panel=p.locator('#mm-panel')
    await disc.click()
    await p.locator('.mm-list button').first().waitFor()
    const b=await panel.boundingBox(),d=await disc.boundingBox()
    assert(b&&b.x>=0&&b.y>=0&&b.x+b.width<=width+1&&b.y+b.height<=height+1,'panel fits '+width+'×'+height)
    assert(d&&d.x>=0&&d.y>=0&&d.x+d.width<=width+1&&d.y+d.height<=height+1,'disc fits '+width+'×'+height)
    assert(await p.locator('[data-action=play]').isVisible())
    assert(await p.locator('[data-action=down]').isVisible())
    await disc.click()
    assert(!await panel.isVisible())
    console.log('PASS responsive panel and disc fit',width+'×'+height)
    await p.close()
  }
}
async function concurrency(){
 const ctx=await browser.newContext()
 await ctx.route('https://**/*',r=>r.abort())
 const tab=async()=>{
   const p=await ctx.newPage()
   p.setDefaultTimeout(6500)
   await p.addInitScript(()=>{const Native=Audio;window.all=[];window.Audio=class extends Native{constructor(...a){super(...a);window.all.push(this)}}})
   await p.goto(url)
   await p.locator('#mm-disc').click()
   await p.locator('.mm-list button').first().waitFor()
   return p
 }
 const x=await tab(),y=await tab()
 await x.evaluate(()=>{for(let i=0;i<10;i++){for(const id of ['ember','dusk','orbit'])document.querySelector('[data-track='+id+']').click()}})
 await x.locator('.mm-playing').waitFor()
 assert.equal(await x.evaluate(()=>all.filter(a=>a.getAttribute("src")).length),1)
 await y.locator('[data-track=orbit]').click()
 await y.locator('.mm-playing').waitFor()
 await x.waitForFunction(()=>all.every(a=>a.paused))
 console.log("PASS rapid track switch and two tabs on same origin")
 await y.evaluate(()=>{document.querySelector('[data-track=dusk]').click();document.querySelector('button[title*="Rạp chiếu 3D"]').click()})
 await y.locator('#mm-disc').waitFor({state:'hidden'})
 await y.waitForTimeout(1300)
 assert.equal(y.workers().length,0)
 assert(await y.evaluate(()=>all.every(a=>a.paused&&!a.getAttribute('src'))))
 console.log("PASS canceled pending worker on cinema entry")
 await ctx.close()
}
try{
  await check(false)
  await check(true)
  await concurrency()
  await responsive()
  assert.deepEqual(errors,[])
}finally{await browser.close()}
