// Deno integration regression tests for the actual Edge handler. All network calls
// are mocked; no real API key, login, Gemini quota, Supabase write or user data.
import { handleJarvisRequest } from "../supabase/functions/jarvis-chat/handler.ts";

const assert = (value: unknown, msg = "assertion failed") => { if (!value) throw Error(msg); };
const equal = (actual: unknown, expected: unknown) => assert(actual === expected, JSON.stringify(actual) + " !== " + JSON.stringify(expected));
const origin = "https://khoa560560.github.io";
const endpoint = "https://example.test/functions/v1/jarvis-chat";
const auth = async () => ({ok:true,key:"u:qa-mock"});
const deny = async () => ({ok:false,key:""});
const req = (body:unknown, extra={}) => new Request(endpoint,{method:"POST",headers:{"Content-Type":"application/json",origin},body:JSON.stringify(body),...extra});
const newsXml = "<rss><channel><item><title>Avengers: Doomsday chiếu sớm ở Việt Nam</title><link>https://news.google.com/rss/articles/QA_TEST</link><source>VnExpress</source><pubDate>"+new Date("2026-12-15T12:00:00Z").toUTCString()+"</pubDate></item></channel></rss>";
const pack = {updatedAt:new Date().toISOString(),items:[{id:"tmdb",title:"Avengers: Doomsday",summary:"Phát hành 2027-04-27",url:"https://www.themoviedb.org/movie/1",sourceName:"TMDB Official API",sourceType:"official",universe:"MCU",topic:"Lịch phát hành",publishedAt:"2027-04-27"}]};
const okSse=()=>new Response('data: '+JSON.stringify({candidates:[{content:{parts:[{text:"Bạn đã xem suất chiếu sớm, đúng rồi!"}]}}],usageMetadata:{promptTokenCount:800,candidatesTokenCount:100,totalTokenCount:900}})+'\n\n',{status:200,headers:{"Content-Type":"text/event-stream"}});
Deno.test("JARVIS actual handler: auth, CORS, validation, streaming, free lookup, quota, transient failure",async(t)=>{
  const oldFetch=globalThis.fetch;
  const oldKey=Deno.env.get("GEMINI_API_KEY");
  Deno.env.set("GEMINI_API_KEY","mock-only-qa-key");
  let calls:Array<{url:string,body:string}>=[];
  let geminiStatuses:number[]=[];
  let rssFail=false;
  globalThis.fetch=async(input:RequestInfo|URL,init?:RequestInit)=>{
    const url=String(input);
    calls.push({url,body:String(init?.body||"")});
    if (url.includes("news.google.com/rss/search")) return rssFail?new Response("blocked",{status:503}):new Response(newsXml);
    if (url.includes("marvel-knowledge.json")) return new Response(JSON.stringify(pack),{headers:{"Content-Type":"application/json"}});
    if (url.includes("generativelanguage.googleapis.com")) {
      const status=geminiStatuses.shift()||200;
      return status===200?okSse():new Response("error",{status});
    }
    throw Error("Unexpected network: "+url);
  };
  const geminiCalls=()=>calls.filter(x=>x.url.includes("generativelanguage.googleapis.com"));
  try{
    await t.step("OPTIONS returns CORS",async()=>{const r=await handleJarvisRequest(new Request(endpoint,{method:"OPTIONS",headers:{origin}}));equal(r.status,204);equal(r.headers.get("Access-Control-Allow-Origin"),origin)});
    await t.step("GET reports v2 without any Gemini quota",async()=>{const r=await handleJarvisRequest(new Request(endpoint));const j=await r.json();equal(r.status,200);equal(j.freeLiveNewsLookup,true);equal(j.searchGroundingEnabled,false);equal(j.ephemeralMemory,true);equal(geminiCalls().length,0)});
    await t.step("reject unauthenticated caller",async()=>{const r=await handleJarvisRequest(req({message:"Hello"}),deny);equal(r.status,401);equal(geminiCalls().length,0)});
    await t.step("reject unauthorized origin",async()=>{const r=await handleJarvisRequest(req({message:"Hello"},{headers:{origin:"https://malicious.example","Content-Type":"application/json"}}),auth);equal(r.status,403)});
    await t.step("invalid body, empty message, oversized message",async()=>{equal((await handleJarvisRequest(req(null),auth)).status,400);equal((await handleJarvisRequest(req({message:" "}),auth)).status,400);equal((await handleJarvisRequest(req({message:"x".repeat(1501)}),auth)).status,400);equal(geminiCalls().length,0)});
    await t.step("streaming Doomsday includes current VN date, preview evidence, sources and usage",async()=>{
      calls=[];
      const r=await handleJarvisRequest(req({message:"Mình đã xem Doomsday ngày 17/12 rồi, email test@example.com",history:[],useSearch:true}),auth,()=>new Date("2026-12-17T14:00:00Z"));
      equal(r.status,200);
      const text=await r.text();
      assert(text.includes("suất chiếu sớm")&&text.includes('"usage"')&&text.includes('"sources"')&&text.includes('"done":true'),"SSE incomplete");
      equal(geminiCalls().length,1);
      const payload=JSON.parse(geminiCalls()[0].body);
      assert(payload.system_instruction.parts[0].text.includes("Asia/Ho_Chi_Minh"));
      assert(payload.system_instruction.parts[0].text.includes("Không chế giễu"));
      assert(payload.contents.at(-1).parts[0].text.includes("17/12/2026"),"missing verified preview");
      assert(!("tools" in payload),"paid grounding unexpectedly enabled");
      const rssCalls=calls.filter(x=>x.url.includes("news.google.com"));
      equal(rssCalls.length,1);
      assert(!rssCalls[0].url.includes("example.com")&&!rssCalls[0].url.includes("example%2Ecom"),"private user content sent to news provider");
    });
    await t.step("search failure gracefully falls back to Gemini and sources",async()=>{
      calls=[];rssFail=true;
      const r=await handleJarvisRequest(req({message:"Secret Wars khi nào khởi chiếu?"}),auth);
      equal(r.status,200);const s=await r.text();assert(s.includes('"liveLookupStatus":"unavailable"'));equal(geminiCalls().length,1);
      assert(JSON.parse(geminiCalls()[0].body).system_instruction.parts[0].text.includes("unavailable"));
      rssFail=false;
    });
    await t.step("ordinary chat uses no news lookup and no spoiler permission",async()=>{calls=[];const r=await handleJarvisRequest(req({message:"Chào bạn"}),auth);equal(r.status,200);const s=await r.text();assert(s.includes('"liveLookupStatus":"not_needed"'));assert(s.includes('"spoilerAllowed":false'));equal(calls.filter(x=>x.url.includes("news.google.com")).length,0);equal(geminiCalls().length,1)});
    await t.step("429: fails cleanly, no retries",async()=>{calls=[];geminiStatuses=[429];const r=await handleJarvisRequest(req({message:"Chào bạn"}),auth);equal(r.status,429);equal((await r.json()).error,"QUOTA_EXCEEDED");equal(geminiCalls().length,1)});
    await t.step("503 then success: exactly one retry",async()=>{calls=[];geminiStatuses=[503,200];const r=await handleJarvisRequest(req({message:"Chào bạn"}),auth);equal(r.status,200);await r.text();equal(geminiCalls().length,2)});
    await t.step("503 twice: stop and report failure",async()=>{calls=[];geminiStatuses=[503,503];const r=await handleJarvisRequest(req({message:"Chào bạn"}),auth);equal(r.status,502);equal(geminiCalls().length,2)});
    await t.step("separate session has no earlier history",async()=>{calls=[];const r=await handleJarvisRequest(req({message:"Hi"}),auth);equal(r.status,200);await r.text();const p=JSON.parse(geminiCalls()[0].body);equal(p.contents.length,1);assert(!JSON.stringify(p).includes("test@example.com"))});
  }finally{
    globalThis.fetch=oldFetch;
    if (oldKey===undefined) Deno.env.delete("GEMINI_API_KEY"); else Deno.env.set("GEMINI_API_KEY",oldKey);
  }
});
