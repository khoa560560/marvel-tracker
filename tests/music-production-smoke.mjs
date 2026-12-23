// After Pages deploy: verify the published version and every update asset, then
// download using the production launcher into a fresh temporary directory.
// Does not touch any installed desktop app.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {desktop} from '../desktop/server.mjs'
const expected=JSON.parse(fs.readFileSync('version.json','utf8'))
const base='https://khoa560560.github.io/marvel-tracker/'
const wait=ms=>new Promise(r=>setTimeout(r,ms))
let published=null
for(let i=0;i<36;i++){
  try{
    const r=await fetch(base+'version.json?release-check='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(10000)})
    if(r.ok){published=await r.json();if(published.version===expected.version)break}
  }catch{}
  await wait(8000)
}
assert.equal(published?.version,expected.version,'Pages has not published this release')
assert.deepEqual(published.assets,expected.assets,'Pages manifest differs')
const root=fs.mkdtempSync(path.join(os.tmpdir(),'marvel-music-release-'))
try{
  fs.mkdirSync(path.join(root,'launcher'))
  const app=desktop(root)
  const result=await app.sync(45000)
  assert.match(result,/^Updated/)
  assert.equal(app.version(),expected.version)
  for(const f of expected.assets){
    const local=fs.readFileSync(f),remote=fs.readFileSync(path.join(root,'dist',f))
    assert(local.equals(remote),'Published asset differs: '+f)
  }
  assert.equal(await app.sync(30000),'Current '+expected.version)
  console.log('PASS Pages revision, exact files, clean desktop download and second check',expected.version,expected.assets.length,'assets')
}finally{fs.rmSync(root,{recursive:true,force:true})}
