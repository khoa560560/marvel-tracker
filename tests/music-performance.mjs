// Run separately from the functional suite, on an otherwise idle Linux VM.
// Process CPU and proportional resident RAM cover the whole isolated Chrome instance.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {chromium} from 'playwright-core'

const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium'})
try{
  const p=await b.newPage({viewport:{width:1366,height:800}})
  await p.route('https://**/*',r=>r.request().url().includes('api.themoviedb.org')?r.fulfill({json:{results:[]}}):r.abort())
  await p.goto(process.env.MUSIC_URL||'http://127.0.0.1:5173/')
  const c=await p.context().newCDPSession(p), chrome=await b.newBrowserCDPSession()
  const processes=async()=>(await chrome.send('SystemInfo.getProcessInfo')).processInfo
  const cpu=async()=>(await processes()).reduce((sum,proc)=>sum+proc.cpuTime,0)
  const heap=async()=>{
    await c.send('HeapProfiler.collectGarbage')
    const mem=await c.send('Runtime.getHeapUsage')
    const dom=await c.send('Memory.getDOMCounters')
    return {MiB:+(mem.usedSize/2**20).toFixed(3),nodes:dom.nodes,listeners:dom.jsEventListeners}
  }
  async function measure(name){
    await p.waitForTimeout(1000)
    const before=await cpu(),start=performance.now()
    await p.waitForTimeout(5000)
    const used=await cpu()-before
    const percent=used*100000/(performance.now()-start)
    let kib=0
    for(const {id} of await processes()){
      try{kib+=Number(readFileSync('/proc/'+id+'/smaps_rollup','utf8').match(/^Pss:\s+(\d+)/m)[1])}catch{}
    }
    console.log(name,{cpuPercentOneCore:+percent.toFixed(2),pssMiB:kib?+(kib/1024).toFixed(2):null,heap:await heap()})
  }
  const disc=p.locator('#mm-disc')
  await disc.waitFor()
  console.log('Chrome',b.version())
  await measure('idle before first click')
  await disc.click()
  await p.locator('[data-track=orbit]').click()
  await p.locator('.mm-playing').waitFor()
  await measure('playing, open')
  await disc.click()
  await measure('playing, collapsed')
  await disc.click()
  await p.locator('[data-action=play]').click()
  await p.locator('#mm-disc:not(.mm-playing)').waitFor()
  await disc.click()
  await measure('paused')
  async function stress(){
    await p.evaluate(async()=>{
      const button=document.querySelector('#mm-disc')
      const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
      for(let i=0;i<25;i++){
        button.click()
        await frame()
        document.querySelector('[data-action=shuffle]').click()
        button.click()
        await frame()
      }
    })
    await p.waitForTimeout(350)
    return heap()
  }
  const a=await stress(),m=await stress(),z=await stress()
  console.log('After 25, 50 and 75 cycles',a,m,z)
  assert(z.listeners<=a.listeners+3&&z.nodes<a.nodes+80&&z.MiB<a.MiB+1)
  assert.equal(p.workers().length,0)
}finally{await b.close()}
