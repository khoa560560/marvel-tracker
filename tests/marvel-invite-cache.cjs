const fs=require('fs'),http=require('node:http'),assert=require('node:assert/strict'),{chromium}=require('playwright-core')
// Run from the repository with node tests/marvel-invite-cache.cjs.
process.chdir(require("node:path").resolve(__dirname,".."))
const current=JSON.parse(fs.readFileSync("version.json","utf8")).version
let release=current,reqs=[]
const prefix='/marvel-tracker/'
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost'),path=url.pathname.slice(prefix.length)||'index.html'
 if(!url.pathname.startsWith(prefix)||!/^([\w-]+\/)*[\w.-]+\.(?:html|js|css|json|svg|png|ico|webmanifest)$/.test(path)||!fs.existsSync(path)||!fs.statSync(path).isFile()){res.writeHead(404);res.end();return}
 reqs.push(path+url.search)
 res.setHeader('Content-Security-Policy',"connect-src 'self'")
 res.setHeader('Cache-Control','public,max-age=3600')
 if(path==='version.json'&&release==='offline'){res.writeHead(503);return res.end()}
 const file=path==='version.json'?JSON.stringify({version:release}):path==='assets/index-LiveTmdb2.js'?fs.readFileSync(path,'utf8').replace(current,release==='offline'?current:release):fs.readFileSync(path)
 res.setHeader('Content-Type',path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':path.endsWith('.html')?'text/html':path.endsWith('.json')?'application/json':path.endsWith('.svg')?'image/svg+xml':'image/png')
 res.end(file)
})
;(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
 try{
 const ctx=await b.newContext()
 // Use the real HTTP cache. Only replace the signaling transport and clipboard.
 await ctx.addInitScript(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.link=value}});window.WebSocket=class extends EventTarget{constructor(){super();this.readyState=0}close(){}send(){}}})
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(10000)
 const base='http://127.0.0.1:'+server.address().port+prefix
 await p.goto(base+'?cinema=marvel',{waitUntil:'domcontentloaded'})
 await p.locator('.mh-hall[data-state=ready]').waitFor()
 await p.locator('.mh-film').click();await p.getByRole('button',{name:'Mời bạn / Xem chung',exact:true}).click();await p.waitForFunction(()=>window.link)
 const link=new URL(await p.evaluate(()=>window.link));assert.equal(link.origin,'https://khoa560560.github.io');assert.equal(link.pathname,prefix);assert.equal(link.searchParams.get('latest'),'1');assert.equal(link.searchParams.get('theme'),'marvel')
 const room=link.searchParams.get('room');assert(/^MCU-\d{6}$/.test(room))
 const invite=base+link.search+'#preserved'
 for(const [version,where] of [[current,invite],['mock-release-next',invite],['mock-release-later',invite.replace('&latest=1','')],['offline',invite]]){
   release=version;reqs.length=0;await p.goto('about:blank');await p.goto(where,{waitUntil:'domcontentloaded'})
   await p.locator('.mh-solo[data-shared=true] .mh-hall[data-state=ready]').waitFor()
   assert.equal(p.url(),where)
   assert.equal(await p.locator('.mh-room').count(),0)
   const loaded=await p.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name).filter(s=>s.includes('index-LiveTmdb2.js')||s.includes('marvel-hall.js')||s.includes('version.json?invite')))
   const js=loaded.filter(x=>x.includes('index-LiveTmdb2.js'))
   assert.equal(js.length,1);assert(reqs.some(x=>x.startsWith('version.json?invite=')))
   assert(new URL(js[0]).searchParams.get('v').startsWith(version==='offline'?'open-':version))
   if(version!=='offline')assert(loaded.some(x=>x.includes('marvel-hall.js?v='+version)))
   console.log('PASS',version,'HTML network hits',reqs.filter(x=>x.startsWith('index.html')).length,loaded.map(x=>x.split('/').pop()))
 }
 await p.locator('.mh-film').click();await p.getByRole('button',{name:'Rời rạp',exact:true}).click()
 await p.locator('.mh-solo').waitFor({state:'detached'});assert.equal(p.url(),base+'#preserved')
 console.log('leave OK',errors);assert.deepEqual(errors,[])
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
