// Forged packets in a real Supabase room: only the host moves the screen, and only web addresses play.
// Needs the static server of marvel-hall-qa and network access.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const base=process.env.QA_BASE||'http://127.0.0.1:5173'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium'})
async function open(url){
  const page=await(await browser.newContext()).newPage()
  await page.addInitScript(()=>{
    window.hacked=0;window.offers=0
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.invitation=t}}})
    const RTC=RTCPeerConnection;window.RTCPeerConnection=function(...a){offers++;return new RTC(...a)}
    const send=WebSocket.prototype.send;let socket,join
    WebSocket.prototype.send=function(d){if(typeof d==='string'&&d.includes('phx_join')){socket=this;join=JSON.parse(d);window.me=join[4].config.presence.key}return send.call(this,d)}
    window.forge=(event,data)=>send.call(socket,JSON.stringify([join[0],'9'+Date.now()%1e6,join[2],'broadcast',{type:'broadcast',event,payload:{room:join[2].split('watch-party-')[1],cinema:'marvel',...data}}]))
  })
  await page.goto(base+url)
  await page.locator('.mh-hall[data-state=ready]').waitFor()
  return page
}
try{
  const host=await open('/?cinema=marvel')
  await host.locator('.mh-film').click()
  await host.locator('.mh-share').first().click()
  await host.waitForFunction(()=>window.invitation)
  const invite='/'+new URL(await host.evaluate(()=>invitation)).search
  await host.getByText(/người trong rạp/).waitFor()
  const victim=await open(invite),guest=await open(invite)
  await host.getByText(/3 người trong rạp/).waitFor()
  await host.waitForTimeout(1500)
  const [h,v,g]=await Promise.all([host,victim,guest].map(p=>p.evaluate(()=>me)))
  const film={ytId:null,extMedia:{kind:'video',url:'https://example.com/a.webm',label:'x'}}
  await guest.evaluate(([from,film])=>forge('wp-yt',{from,...film}),[g,film])
  for(const to of [h,v])await guest.evaluate(([from,to])=>forge('wp-offer',{from,to,sdp:{type:'offer',sdp:'v=0\r\n'}}),[g,to])
  await host.waitForTimeout(800)
  for(const p of [host,victim])assert.deepEqual(await p.evaluate(()=>[offers,document.querySelectorAll('.mh-player video').length]),[0,0],'a guest reached the screen')
  await host.evaluate(from=>forge('wp-yt',{from,ytId:null,extMedia:{kind:'iframe',url:'javascript:parent.hacked=1',label:'x'}}),h)
  await host.waitForTimeout(800)
  assert.deepEqual(await victim.evaluate(()=>[hacked,document.querySelectorAll('.mh-player iframe').length]),[0,0],'a script address was accepted')
  await host.evaluate(([from,film])=>forge('wp-yt',{from,...film}),[h,film])
  await victim.locator('.mh-player video').waitFor({state:'attached',timeout:5000})
  console.log('PASS only the host changes the screen, only with web addresses')
}finally{await browser.close()}
