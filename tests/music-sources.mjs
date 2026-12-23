// Live release gate, separate from offline QA. No media downloading or API key.
// A successful metadata response alone does not verify playback or territory rights.
import {catalog} from '../assets/music-library.js'
import assert from 'node:assert/strict'
assert.equal(catalog.length,10,'initial curated Marvel catalog')
assert.equal(new Set(catalog.map(t=>t.id)).size,catalog.length)
for(const t of catalog){
  assert(/^[\w-]{11}$/.test(t.id))
  const endpoint=new URL('https://www.youtube.com/oembed')
  endpoint.searchParams.set('format','json')
  endpoint.searchParams.set('url','https://www.youtube.com/watch?v='+t.id)
  let response
  try{
    response=await fetch(endpoint,{signal:AbortSignal.timeout(9000)})
  }catch(error){
    console.error('BLOCKED YouTube metadata:',error.cause?.message||error.message)
    process.exitCode=2
    break
  }
  if(!response.ok){
    console.error('FAIL',t.title,response.status)
    process.exitCode=1
    if(response.status===429||response.status===403)break
    continue
  }
  const {title,author_name}=await response.json()
  const matches=title?.toLowerCase().includes(t.match)
  const normalize=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'')
  const publisher=normalize(author_name), expected=normalize(t.publisher)
  const official=publisher.includes(expected)||(expected==='elo'&&publisher.includes('electriclightorchestra'))
  console.log(matches&&official?'VERIFIED TITLE / PUBLISHER':'MISMATCH',t.film,t.id,title,author_name)
  if(!matches||!official)process.exitCode=1
}
