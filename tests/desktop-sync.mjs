// Test the shipped launcher in disposable Windows and Linux directories.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {desktop} from '../desktop/server.mjs';
import {install} from '../desktop/install-sync.mjs';
const run=promisify(execFile);
const root=fs.mkdtempSync(path.join(os.tmpdir(),'Marvel Tracker QA '));
const dir=path.join(root,'launcher'),dist=path.join(root,'dist');
fs.mkdirSync(dir);fs.mkdirSync(dist);
const json=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const prod=json('version.json'),installed=()=>json(path.join(dist,'version.json')).version;
const old='2026.12.19-marvelhall.22',next='2099.01.01-marvelhall.28';
const entries=['server.mjs','start-marvel-tracker.vbs'];
for(const name of entries)fs.copyFileSync(path.join('desktop',name),path.join(dir,name));
const vbs=path.join(dir,entries[1]);
fs.writeFileSync(vbs,fs.readFileSync(vbs,'utf8').replace(' --app=http',' --start-fullscreen --app=http'));
fs.appendFileSync(path.join(dir,entries[0]),'\n//previous version\n');
fs.writeFileSync(path.join(dist,'version.json'),JSON.stringify({...prod,version:old}));
install(root);install(root);
assert.equal(fs.readdirSync(dir).filter(f=>f.startsWith('backup-sync-')).length,1);
assert.match(fs.readFileSync(vbs,'utf8'),/--start-fullscreen --app=http:\/\/localhost:5173/);
assert.match(fs.readFileSync(vbs,'utf8'),/--prepare", 0, True/);
const serverPath=path.join(dir,entries[0]);
if(process.platform==='win32'){
  const probe=path.join(dir,'check.vbs');
  const script=fs.readFileSync(vbs,'utf8').split('WshShell.Run "node')[0];
  fs.writeFileSync(probe,script+'WScript.Echo updateResult\r\n');
  fs.writeFileSync(serverPath,'if(process.argv[2]!=="--prepare")throw Error();console.log("check");');
  try{
    const result=await run('cscript.exe',['//nologo',probe],{windowsHide:true});
    assert.equal(result.stdout.trim(),'0');
  }finally{fs.copyFileSync('desktop/server.mjs',serverPath)}
  console.log('PASS Windows Script Host waits for the updater, spaces in path, fullscreen kept');
}
let remote=prod.version,calls=0,blocked='',fail=false;
const respond=async(url,{signal})=>{
  calls++;
  const u=new URL(url);
  assert.equal(u.origin,'https://khoa560560.github.io');
  const f=u.pathname.slice('/marvel-tracker/'.length);
  if(fail)return new Promise((res,rej)=>signal.addEventListener('abort',()=>rej(Error('timeout'))));
  if(f===blocked)return new Response('missing',{status:404});
  if(f==='version.json')return Response.json({...prod,version:remote});
  if(f==='assets/index-LiveTmdb2.js')return new Response(fs.readFileSync(f,'utf8').replace(prod.version,remote));
  return new Response(fs.readFileSync(f));
};
const app=desktop(root,respond);
const listen=()=>new Promise(r=>app.server.listen(0,'127.0.0.1',r));
await listen();
const base='http://127.0.0.1:'+app.server.address().port;
try{
  const html=await fetch(base);
  assert.equal(html.status,200);
  assert.equal(installed(),prod.version);
  assert.equal(html.headers.get('x-marvel-build'),'desktop');
  for(const f of prod.assets)assert.deepEqual(fs.readFileSync(path.join(dist,f)),fs.readFileSync(f));
  console.log('PASS first navigation',old,'->',prod.version,'all assets match production');
  const before=calls;
  const results=await Promise.all([app.sync(),app.sync(),app.sync()]);
  assert.equal(calls,before+1);assert.ok(results.every(x=>x==='Current '+prod.version));
  console.log('PASS concurrent launches use a single manifest');
  remote=next;blocked='assets/marvel-hall.js';
  assert.match(await app.sync(),/404/);assert.equal(installed(),prod.version);
  assert.deepEqual(fs.readFileSync(path.join(dist,'assets/index-LiveTmdb2.js')),fs.readFileSync('assets/index-LiveTmdb2.js'));
  blocked='';fail=true;assert.match(await app.sync(100),/timeout/);fail=false;
  assert.equal(installed(),prod.version);
  const local=desktop(root,async()=>Response.json({...prod,version:next,assets:[...prod.assets,'../launcher/server.mjs']}));
  assert.match(await local.sync(),/Invalid asset/);
  assert.equal(installed(),prod.version);
  const rename=fs.renameSync;
  let inject=true;
  fs.renameSync=(src,dst)=>{
    if(inject&&dst===path.join(dist,'version.json')){inject=false;throw Error('locked file')}
    return rename(src,dst);
  };
  try{assert.match(await app.sync(),/locked file/)}finally{fs.renameSync=rename}
  assert.equal(installed(),prod.version);
  assert.deepEqual(fs.readFileSync(path.join(dist,'assets/index-LiveTmdb2.js')),fs.readFileSync('assets/index-LiveTmdb2.js'));
  console.log('PASS timeout, missing asset, invalid path and failed commit rollback');
  // Start a second updater while the original server keeps its socket.
  const second=desktop(root,respond);
  assert.match(await second.sync(),/^Updated/);
  assert.equal((await (await fetch(base+'/version.json')).json()).version,next);
  assert.ok((await (await fetch(base+'/assets/index-LiveTmdb2.js')).text()).includes(next));
  remote=prod.version;assert.match(await second.sync(),/Ignored older/);
  assert.equal(installed(),next);
  fs.writeFileSync(path.join(dist,'local-build.json'),'{}');
  const dev=desktop(root,respond);assert.equal(await dev.sync(),'Local build');
  assert.equal((await fetch(base+'/../launcher/server.mjs')).status,404);
  console.log('PASS active server uses next release without a restart, stale release ignored, local build protected');
}finally{app.server.close()}

// Read the real, published site into a fresh temporary folder. Never execute the
// downloaded code. Matching releases must not have different runtime files.
if(process.env.GITHUB_ACTIONS==='true'){
  const folder=fs.mkdtempSync(path.join(os.tmpdir(),'Marvel Pages QA '));
  fs.mkdirSync(path.join(folder,'launcher'));
  const live=desktop(folder);
  const outcome=await live.sync(30000);
  console.log('Pages download on Windows:',outcome);
  assert.match(outcome,/^Updated/);
  const release=live.version();
  assert.equal((await live.sync(30000)),'Current '+release);
  if(release===prod.version){
    const clean=file=>fs.readFileSync(file,'utf8').replaceAll('\r\n','\n');
    for(const f of prod.assets.filter(p=>/\.(?:js|css|html)$/.test(p))){
      assert.ok(clean(f)===clean(path.join(folder,'dist',f)),'Version reused with different '+f);
    }
    console.log('PASS published application and Windows files match');
  }
  console.log('PASS real network check and second open',release);
}
