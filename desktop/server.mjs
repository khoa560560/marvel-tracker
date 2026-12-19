// One installer, one stable browser origin. Production sources are fixed here,
// never supplied by a browser request or by the release manifest.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as wait} from 'node:timers/promises';
const self=fileURLToPath(import.meta.url);
const origin='https://khoa560560.github.io/marvel-tracker/';
const required=['index.html','manifest.webmanifest','assets/index-LiveTmdb2.js','assets/marvel-hall.js','assets/index-D_ZjDGD4.css','assets/marvel-screen-hd.css'];
const allowed=/^(?:index\.html|manifest\.webmanifest|assets\/[\w-]+\.(?:js|css|svg|png|jpg|webp)|[\w-]+\.(?:png|ico|svg)|data\/marvel-knowledge\.json)$/;
const read=p=>fs.readFileSync(p,'utf8');
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
function manifest(bytes){
  const m=JSON.parse(bytes);
  check(typeof m.version==='string'&&/^\d{4}\.\d\d\.\d\d-[\w.-]{1,80}$/.test(m.version),'Invalid release ID');
  check(Array.isArray(m.assets)&&m.assets.length<=100&&required.every(f=>m.assets.includes(f)),'Missing required assets');
  check(m.assets.every(f=>typeof f==='string'&&allowed.test(f))&&new Set(m.assets.map(f=>f.toLowerCase())).size===m.assets.length,'Invalid asset path');
  return m;
}
function older(a,b){
  if(a.slice(0,10)!==b.slice(0,10))return a.slice(0,10)<b.slice(0,10);
  return a.replace(/\d+$/,'')===b.replace(/\d+$/,'')&&a.localeCompare(b,'en',{numeric:true})<0;
}
function verify(f,bytes,version){
  check(bytes.length>0,'Empty '+f);
  if(f.endsWith('.png'))return check(bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a',f);
  if(f.endsWith('.ico'))return check(bytes.readUInt32LE(0)===65536,f);
  const s=bytes.toString('utf8');
  if(f==='index.html')return check(s.includes('id="root"')&&s.includes(required[2])&&s.includes('</html>'),'Incomplete index');
  check(!/^\s*<(?:!doctype html|html)/i.test(s),'Unexpected HTML for '+f);
  if(f===required[2])check(s.includes('const _APP_VERSION="'+version+'"')&&s.length>10000,'Release mismatch');
  if(f===required[3])check(s.includes('export function startHall(')&&s.length>10000,'Incomplete cinema');
  if(f.endsWith('.webmanifest')||f.endsWith('.json'))JSON.parse(s);
  if(f.endsWith('.svg'))check(s.includes('<svg'),f);
}
function replace(p,buf){
  const tmp=p+'.mt-'+process.pid+'-'+Date.now();
  fs.writeFileSync(tmp,buf,{flag:'wx'});
  try{fs.renameSync(tmp,p)}catch(e){fs.unlinkSync(tmp);throw e}
}
function target(dir,file){
  check(file==='version.json'||allowed.test(file),'Unexpected file');
  const dest=path.join(dir,file);
  for(const d of new Set([dir,path.dirname(dest)])){
    if(!fs.existsSync(d))fs.mkdirSync(d);
    check(fs.lstatSync(d).isDirectory(),'Unexpected directory');
  }
  if(fs.existsSync(dest))check(fs.lstatSync(dest).isFile(),'Unexpected file type');
  return dest;
}

export function desktop(root,request=fetch){
  const dist=path.join(root,'dist'),launcher=path.join(root,'launcher');
  const local=fs.existsSync(path.join(dist,'local-build.json'));
  const lock=path.join(launcher,'sync.lock'),journal=path.join(launcher,'sync-pending.json');
  const previous=path.join(launcher,'previous-web'),status=path.join(launcher,'last-update.txt');
  const file=f=>target(dist,f),version=()=>manifest(read(file('version.json'))).version;
  let pending,last=0;
  function rollback(){
    if(!fs.existsSync(journal))return;
    for(const f of JSON.parse(read(journal)))replace(file(f),fs.readFileSync(target(previous,f)));
    fs.unlinkSync(journal);
  }
  function apply(data){
    const saved=[];
    for(const [f,b] of data){
      const dst=file(f);
      if(!fs.existsSync(dst))continue;
      if(fs.readFileSync(dst).equals(b)){data.delete(f);continue}
      fs.copyFileSync(dst,target(previous,f));saved.push(f);
    }
    if(!data.size)return;
    replace(journal,JSON.stringify(saved));
    try{
      for(const [f,b] of data)replace(file(f),b);
      fs.unlinkSync(journal);
    }catch(err){rollback();throw err}
  }
  async function download(timeout){
    const ctl=new AbortController(),limit=setTimeout(()=>ctl.abort(),timeout);
    const nonce=Date.now();let total=0;
    async function get(f){
      const r=await request(origin+f+'?desktop='+nonce+'-'+Date.now(),{cache:'no-store',redirect:'error',signal:ctl.signal});
      check(r.ok,'HTTP '+r.status+' '+f);
      const parts=[];
      for await(const b of r.body){
        total+=b.length;check(total<35*1024*1024,'Release too large');parts.push(b);
      }
      return Buffer.concat(parts);
    }
    try{
      const raw=await get('version.json'),remote=manifest(raw);
      let installed='';
      try{installed=version()}catch{}
      if(installed&&older(remote.version,installed))return 'Ignored older release '+remote.version;
      if(installed===remote.version&&required.every(f=>fs.existsSync(file(f)))&&
         read(file(required[2])).includes('const _APP_VERSION="'+installed+'"'))return 'Current '+installed;
      const queue=remote.assets.slice(),files=new Map();
      await Promise.all(Array.from({length:4},async()=>{
        while(queue.length){
          const f=queue.shift(),buf=await get(f);
          verify(f,buf,remote.version);
          files.set(f,buf);
        }
      }));
      const again=manifest(await get('version.json'));
      check(again.version===remote.version&&JSON.stringify(again.assets)===JSON.stringify(remote.assets),'Release changed during download');
      const index=files.get('index.html');files.delete('index.html');
      files.set('index.html',index);files.set('version.json',raw);
      apply(files);
      return 'Updated '+installed+' -> '+remote.version;
    }finally{clearTimeout(limit);ctl.abort()}
  }
  async function update(timeout){
    const start=Date.now();let held=false;
    try{
      for(;;){
        try{fs.writeFileSync(lock,String(process.pid),{flag:'wx'});held=true;break}
        catch(e){
          if(e.code!=='EEXIST')throw e;
          try{
            if(Date.now()-fs.statSync(lock).mtimeMs>45000){fs.unlinkSync(lock);continue}
          }catch(err){if(err.code==='ENOENT')continue;throw err}
          if(Date.now()-start>timeout+1500)throw Error('Update busy');
          await wait(120);
        }
      }
      rollback();
      const result=await download(timeout);
      replace(status,new Date().toISOString()+' '+result+'\n');
      return result;
    }catch(e){
      const result='Offline or update failed: '+e.message;
      try{replace(status,new Date().toISOString()+' '+result+'\n')}catch{}
      return result;
    }finally{
      if(held)fs.unlinkSync(lock);
      last=Date.now();
    }
  }
  function sync(timeout=15000){
    if(local)return Promise.resolve('Local build');
    if(!pending)pending=update(timeout).finally(()=>{pending=null});
    return pending;
  }
  const server=http.createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Marvel-Build',local?'local':'desktop');
    const fail=n=>{res.writeHead(n);res.end()};
    try{
      if(!['GET','HEAD'].includes(req.method))return fail(405);
      if(!/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(req.headers.host||''))return fail(403);
      const url=new URL(req.url,'http://localhost');
      const f=decodeURIComponent(url.pathname.slice(1))||'index.html';
      if(!allowed.test(f)&&f!=='version.json')return fail(404);
      if(!local&&req.headers['sec-fetch-site']!=='cross-site'){
        if(f==='index.html'&&Date.now()-last>3000)await sync();
        if(f==='version.json'&&url.searchParams.has('check')&&Date.now()-last>60000)await sync();
      }
      if(fs.existsSync(journal))return fail(503);
      const dest=path.join(dist,f);
      if(!fs.existsSync(dest))return fail(404);
      const bytes=fs.readFileSync(file(f));
      res.writeHead(200,{'Content-Type':MIME_TYPES[path.extname(f)]||'application/octet-stream'});
      res.end(req.method==='HEAD'?undefined:bytes);
    }catch{fail(500)}
  });
  return {server,sync,version,prepared:()=>{last=Date.now()}};
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};


if(process.argv[1]&&path.resolve(process.argv[1])===self){
  const app=desktop(path.dirname(path.dirname(self)));
  if(process.argv.includes('--prepare')){
    const result=await app.sync();console.log(result);
    if(result.startsWith('Offline'))process.exitCode=2;
  }else{
    if(process.argv.includes('--prepared'))app.prepared();
    app.server.on('error',e=>process.exit(e.code==='EADDRINUSE'?0:1));
    app.server.listen(5173,'127.0.0.1');
  }
}
