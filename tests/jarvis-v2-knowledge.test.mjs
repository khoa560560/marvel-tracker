// Deterministic J.A.R.V.I.S. v2 regression tests; no real API calls.
import { vietnamDate, cleanFeedText, planLookup, spoilerAllowed, parseNewsRss, selectKnowledge, normalizeSource, timeInstructions, createLiveLookup } from "../supabase/functions/jarvis-chat/knowledge.mjs";
const ok=(x,m="assertion failed")=>{if(!x)throw Error(m)};
const eq=(a,b)=>ok(a===b,JSON.stringify(a)+" !== "+JSON.stringify(b));
const now=new Date("2026-12-22T18:00:00Z");
const published="Tue, 15 Dec 2026 12:00:00 GMT";
const item=(title,source="VnExpress",link="ABC123",date=published)=>"<item><title>"+title+"</title><link>https://news.google.com/rss/articles/"+link+"</link><source>"+source+"</source><pubDate>"+date+"</pubDate></item>";
const rss=(...items)=>"<rss><channel>"+items.join("")+"</channel></rss>";
const pack=[{id:"future",title:"Điện Ảnh Mới (Marvel Future Movie)",summary:"Phát hành 2027",url:"https://www.themoviedb.org/movie/123",sourceName:"TMDB Official API",sourceType:"official",topic:"Lịch phát hành",universe:"MCU",publishedAt:"2027-07-01"}];
const no={status:"unavailable",items:[]};
export async function runKnowledgeTests(register) {
 const cases=[
 ["Vietnam midnight",()=>eq(vietnamDate(now),"2026-12-23")],
 ["Vietnam previous day",()=>eq(vietnamDate(new Date("2026-12-22T16:59:59Z")),"2026-12-22")],
 ["Doomsday 17/12 classified as release",()=>{const p=planLookup("Mình xem Doomsday ngày 17/12 rồi về kể nè");eq(p.title,"Avengers: Doomsday");eq(p.topic,"release")}],
 ["Vietnamese title",()=>eq(planLookup("Ngày Tận Thế chiếu sớm chưa?").title,"Avengers: Doomsday")],
 ["Future Secret Wars not special-cased by response",()=>eq(planLookup("Secret Wars khi nào khởi chiếu?").topic,"release")],
 ["Future title from catalog",()=>eq(planLookup("Marvel Future Movie khi nào phát hành?",[],pack).title,"Marvel Future Movie")],
 ["Contextual follow-up uses same movie",()=>eq(planLookup("Phim này khi nào chiếu sớm?",[{role:"user",text:"Mình hỏi về Doomsday"}]).title,"Avengers: Doomsday")],
 ["Greetings avoid network",()=>eq(planLookup("Chào bạn").query,null)],
 ["Normal static character question avoids network",()=>eq(planLookup("Thor là ai?").query,null)],
 ["Lookup sends no personal text",()=>{const p=planLookup("Mình xem Doomsday tối qua với Khoa, email abc@example.com, 0912345678.");ok(!/Khoa|example\.com|0912345678/i.test(p.query));ok(p.query.includes("Avengers: Doomsday"))}],
 ["Spoilers denied by default",()=>eq(spoilerAllowed("Doomsday thế nào?"),false)],
 ["Explicit permission",()=>eq(spoilerAllowed("Cho phép spoiler"),true)],
 ["No-spoiler overrides",()=>eq(spoilerAllowed("Mình đã xem nhưng đừng spoil"),false)],
 ["Unwatched movie overrides historical permission",()=>eq(spoilerAllowed("Mình chưa xem",[{role:"user",text:"Cho phép spoiler"}]),false)],
 ["Explicit current-session permission retained",()=>eq(spoilerAllowed("Kể mình nghe nhé",[{role:"user",text:"Cho phép spoiler"}]),true)],
 ["Feed HTML stripped after decoding",()=>eq(cleanFeedText("&lt;a href='https://example.com'&gt;Tin Marvel&lt;/a&gt;"),"Tin Marvel")],
 ["RSS parses reliable relevant headline",()=>{const p=planLookup("Doomsday khi nào chiếu");const rows=parseNewsRss(rss(item("Avengers: Doomsday chiếu sớm ngày 17/12")),p,now.getTime());eq(rows.length,1);eq(rows[0].sourceType,"news");ok(rows[0].summary.includes("không phải toàn văn"))}],
 ["Unrelated RSS item rejected",()=>eq(parseNewsRss(rss(item("Một bộ phim khác khởi chiếu")),planLookup("Doomsday khi nào chiếu"),now.getTime()).length,0)],
 ["Unrecognized publisher rejected",()=>eq(parseNewsRss(rss(item("Avengers: Doomsday chiếu sớm","Random forum")),planLookup("Doomsday khi nào chiếu"),now.getTime()).length,0)],
 ["Suspicious link rejected",()=>eq(parseNewsRss(rss(item("Doomsday chiếu sớm").replace("https://news.google.com","https://evil.example")),planLookup("Doomsday khi nào chiếu"),now.getTime()).length,0)],
 ["RSS duplicates removed",()=>eq(parseNewsRss(rss(item("Doomsday chiếu sớm"),item("Doomsday chiếu sớm")),planLookup("Doomsday khi nào chiếu"),now.getTime()).length,1)],
 ["Future news rejected",()=>eq(parseNewsRss(rss(item("Doomsday chiếu sớm","VnExpress","Q","Wed, 15 Dec 2027 12:00:00 GMT")),planLookup("Doomsday khi nào chiếu"),now.getTime()).length,0)],
 ["Stale news rejected",()=>eq(parseNewsRss(rss(item("Doomsday chiếu sớm","VnExpress","Q","Wed, 15 Jul 2026 12:00:00 GMT")),planLookup("Doomsday khi nào chiếu"),now.getTime()).length,0)],
 ["Spoiler headline not returned without permission",()=>eq(parseNewsRss(rss(item("Avengers: Doomsday chiếu sớm — major spoiler")),planLookup("Doomsday khi nào chiếu"),now.getTime()).length,0)],
 ["Malformed feed safe",()=>eq(parseNewsRss("<rss><broken>",planLookup("Doomsday khi nào chiếu"),now.getTime()).length,0)],
 ["Verified sneak preview usable on December 17 even when RSS unavailable",()=>{const date=new Date("2026-12-17T14:00:00Z");const msg="Mình xem Doomsday ngày 17 rồi";const items=selectKnowledge(msg,planLookup(msg),[],no,date);ok(items.some(i=>i.eventOn==="2026-12-17"));ok(items.every(i=>i.publishedAt<="2026-12-17"))}],
 ["No preview claim before published evidence",()=>eq(selectKnowledge("Doomsday khi nào chiếu",planLookup("Doomsday khi nào chiếu"),[],no,new Date("2026-12-14T10:00:00Z")).length,0)],
 ["Official and preview distinct after release",()=>{const result=selectKnowledge("Doomsday chiếu chưa?",planLookup("Doomsday chiếu chưa?"),[],no,now);ok(result.some(i=>i.eventOn==="2026-12-18"&&i.sourceType==="official"));ok(result.some(i=>i.eventOn==="2026-12-17"))}],
 ["TMDB not treated as official date",()=>eq(normalizeSource(pack[0]).sourceType,"reference")],
 ["Variety news not first-party",()=>eq(normalizeSource({...pack[0],sourceName:"Variety Film (Marvel)"}).sourceType,"news")],
 ["No fabricated live claim on fallback",()=>{const t=timeInstructions(now,planLookup("Doomsday"),"unavailable","");ok(t.includes("unavailable"));ok(t.includes("không xác minh được"));ok(t.includes("không chế giễu")||t.includes("Không chế giễu"))}],
 ["Actual search cached and safe",async()=>{let calls=0;const p=planLookup("Doomsday khi nào chiếu");const lookup=createLiveLookup(async(url)=>{calls++;ok(url.startsWith("https://news.google.com/rss/search?q="));return {ok:true,text:async()=>rss(item("Doomsday chiếu sớm"))}});eq((await lookup(p,now.getTime())).status,"live");eq((await lookup(p,now.getTime()+1)).status,"cached");eq(calls,1)}],
 ["Network failure fallback",async()=>{const lookup=createLiveLookup(async()=>{throw Error("offline")});eq((await lookup(planLookup("Doomsday khi nào chiếu"),now.getTime())).status,"unavailable")}],
 ["Empty results cached briefly",async()=>{let calls=0;const lookup=createLiveLookup(async()=>{calls++;return {ok:true,text:async()=>"<rss/>"}});const p=planLookup("Doomsday khi nào chiếu");eq((await lookup(p,now.getTime())).status,"no_result");eq((await lookup(p,now.getTime()+1)).status,"no_result");eq(calls,1)}],
 ["No search on routine question",async()=>{let calls=0;const lookup=createLiveLookup(async()=>{calls++;throw Error("unexpected")});eq((await lookup(planLookup("Chào bạn"),now.getTime())).status,"not_needed");eq(calls,0)}],
 ["Concurrent requests deduplicated",async()=>{let calls=0;const lookup=createLiveLookup(async()=>{calls++;return {ok:true,text:async()=>rss(item("Doomsday chiếu sớm"))}});const p=planLookup("Doomsday khi nào chiếu");await Promise.all([lookup(p,now.getTime()),lookup(p,now.getTime())]);eq(calls,1)}]
 ];
 for (const [name,fn] of cases) await register(name,fn);
}
if (typeof Deno!=="undefined") await runKnowledgeTests((name,fn)=>Deno.test(name,fn));
