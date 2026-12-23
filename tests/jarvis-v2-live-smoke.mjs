// Post-deployment smoke check: real network, no conversation or Gemini API quota.
// No authentication credentials are needed for the public health endpoint.
// Missing/invalid authorization MUST NOT start a chat.
import assert from "node:assert/strict";
const endpoint="https://swycpuuwxshwisjrbfbu.supabase.co/functions/v1/jarvis-chat";
const origin="https://khoa560560.github.io";
const health=await fetch(endpoint,{headers:{origin},signal:AbortSignal.timeout(15000)});
assert.equal(health.status,200,"Production health must be reachable");
const h=await health.json();
assert.equal(h.ok,true);
assert.equal(h.configured,true,"Gemini configuration present");
assert.equal(h.ephemeralMemory,true);
assert.equal(h.freeLiveNewsLookup,true);
assert.equal(h.searchGroundingEnabled,false);
assert.ok(typeof h.knowledgeRevision==="string"&&h.knowledgeRevision.startsWith("jarvis-v2"));
assert.ok(h.knowledge.count>0,"Production knowledge pack not empty");
console.log("PASS: live health, configuration, free lookup, knowledge pack", {revision:h.knowledgeRevision,count:h.knowledge.count,model:h.model});
const options=await fetch(endpoint,{method:"OPTIONS",headers:{origin,"Access-Control-Request-Method":"POST","Access-Control-Request-Headers":"authorization,content-type"},signal:AbortSignal.timeout(15000)});
assert.equal(options.status,204);
assert.equal(options.headers.get("access-control-allow-origin"),origin);
console.log("PASS: live browser CORS preflight");
const unauthorized=await fetch(endpoint,{method:"POST",headers:{origin,"Content-Type":"application/json"},body:JSON.stringify({message:"QA: unauthorized request; must not call Gemini"}),signal:AbortSignal.timeout(15000)});
assert.equal(unauthorized.status,401);
assert.equal((await unauthorized.json()).error,"AUTH_REQUIRED");
console.log("PASS: unauthenticated POST blocked before Gemini");
