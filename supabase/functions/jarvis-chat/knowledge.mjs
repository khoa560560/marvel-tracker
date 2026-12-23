// J.A.R.V.I.S. v2: deterministic, free, privacy-preserving knowledge selection.
// No conversation text is sent to the news provider. Cache keys contain only
// public movie titles and a fixed topic; chat and auth tokens are never cached.
export const KNOWLEDGE_REVISION = "jarvis-v2-2026-12-23";
export const norm = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
export function vietnamDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Ho_Chi_Minh", year:"numeric", month:"2-digit", day:"2-digit"}).formatToParts(now);
  const part = (type) => parts.find(p => p.type === type)?.value;
  return [part("year"), part("month"), part("day")].join("-");
}
// Historical evidence, not an answer override. Add verified release evidence
// for other titles through the same record format when available.
export const VERIFIED_RELEASE_EVENTS = [
  {id:"doomsday_disney_vn_20261218", title:"Avengers: Doomsday — khởi chiếu tại Việt Nam", summary:"Disney Asia công bố ngày khởi chiếu chính thức tại rạp: 18/12/2026. Ngày chính thức không loại trừ các suất chiếu sớm.", url:"https://movies.disney.asia/avengers-doomsday", sourceName:"Disney Asia", sourceType:"official", universe:"MCU", topic:"Lịch phát hành", publishedAt:"2026-12-23", observedOn:"2026-12-23", eventOn:"2026-12-18"},
  {id:"doomsday_vn_preview_20261217", title:"Avengers: Doomsday — suất chiếu sớm tại Việt Nam", summary:"Bài ngày 15/12/2026 ghi nhận một số hệ thống rạp có suất chiếu sớm từ 17/12/2026; khởi chiếu chính thức ngày 18/12/2026.", url:"https://ngoisao.vnexpress.net/khan-gia-dat-ve-avengers-doomsday-thuan-tien-qua-momo-5156482.html", sourceName:"Ngôi Sao / VnExpress", sourceType:"news", universe:"MCU", topic:"Lịch phát hành", publishedAt:"2026-12-15", observedOn:"2026-12-23", availableOn:"2026-12-15", eventOn:"2026-12-17"},
  {id:"doomsday_moveek_vn_20261217", title:"Avengers: Ngày Tận Thế — lịch phát hành", summary:"Moveek ghi nhận suất chiếu sớm từ tối 17/12 và phát hành toàn quốc ngày 18/12/2026.", url:"https://moveek.com/phim/avengers-doomsday/", sourceName:"Moveek", sourceType:"reference", universe:"MCU", topic:"Lịch phát hành", publishedAt:"2026-12-23", observedOn:"2026-12-23", eventOn:"2026-12-17"}
];
const ALIASES = [
  ["Avengers: Doomsday",["doomsday","ngay tan the"]],
  ["Avengers: Secret Wars",["secret wars","cuoc chien bi mat"]],
  ["Spider-Man: Brand New Day",["brand new day","ngay moi"]],
  ["Fantastic Four: First Steps",["first steps","buoc di dau tien"]],
  ["Thunderbolts",["thunderbolts"]],
  ["Daredevil: Born Again",["born again","daredevil tai sinh"]],
  ["X-Men '97",["x-men 97","x men 97"]],
  ["Avengers: Endgame",["endgame","hoi ket"]],
  ["Avengers: Infinity War",["infinity war","cuoc chien vo cuc"]],
  ["Spider-Man: No Way Home",["no way home","khong con nha"]]
];
const TIME = /\b(moi nhat|tin (moi|tuc)|hom nay|hom qua|tuan nay|hien tai|sap (chieu|ra|toi)|khi nao|bao gio|ngay (chieu|ra mat|phat hanh)|khoi chieu|lich chieu|suat chieu|chieu som|ra rap|chua ra|chua chieu|da ra|da chieu|dang chieu|vua (di |moi )?xem|moi (di )?xem|da (di )?xem|xem .* (ve|roi)|di xem|cong bo|xac nhan|tin don|trailer|teaser|doanh thu|leak|premiere|release|screening|202[5-9]|20[3-9][0-9])\b/;
const PLOT = /\b(noi dung|cot truyen|tinh tiet|ket phim|ending|after.?credit|post.?credit|hau danh de|cameo|ai chet|spoiler|spoil|giai thich|review|phan tich|nhan vat|dien vien)\b/;
const SPOILER = /\b(spoiler|spoil|leak|ending|post.?credit|after.?credit|cameo|death|dies|killed|ket phim|cai chet|tu vong|ai chet|hau danh de|tiet lo)\b/;
const safeStr = (v, n) => cleanFeedText(v).slice(0,n);
function contains(hay, needle) {return !!needle && (" "+hay.replace(/[^a-z0-9]+/g," ").trim()+" ").includes(" "+needle.replace(/[^a-z0-9]+/g," ").trim()+" ");}
export function cleanFeedText(value) {
  // Decode entities first, THEN remove HTML. Avoid feed markup and raw URL gibberish.
  return String(value ?? "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/&amp;/g,"&")
    .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;|&#39;/g,"'")
    .replace(/&#(\d{1,7});/g,(_,d)=>{const n=Number(d);return n>=32&&n<=0x10ffff?String.fromCodePoint(n):" ";})
    .replace(/<[^>]*>/g," ").replace(/https?:\/\/\S+/g," ").replace(/[<>]/g," ")
    .replace(/\s+/g," ").trim();
}
function titleMatches(text, pack) {
  const q=norm(text);
  for (const [title, aliases] of ALIASES) if (aliases.some(a=>contains(q,a))) return title;
  // Dynamic support for future movies from the public TMDB catalog, not user-provided query text.
  for (const item of pack) {
    if (item.sourceName !== "TMDB Official API") continue;
    const title=safeStr(item.title,120);
    const names=title.replace(/\((\d{4})\)$/,"").split(/[()]/).map(s=>s.trim()).filter(Boolean);
    for (const name of names) {
      if (norm(name).split(/[^a-z0-9]+/).filter(w=>w.length>=3).length >= 2 && contains(q,norm(name))) return name;
    }
  }
  return "";
}
export function spoilerAllowed(message, history=[]) {
  const q=norm(message);
  if (/\b(khong (muon |duoc |cho |can )?(spoil|spoiler)|tranh (spoil|spoiler)|chua (di )?xem|dung (spoil|spoiler|tiet lo)|no spoilers?)\b/.test(q)) return false;
  if (/\b(cho phep (spoil|spoiler)|spoil (di|thoai mai)|co the spoil|khong ngai (spoil|spoiler)|da (di )?xem|vua (di |moi )?xem|moi (di )?xem|di xem .* ve|xem .* roi|ke het)\b/.test(q)) return true;
  for (const h of [...history].reverse()) {
    if (h.role!=="user") continue;
    const t=norm(h.text);
    if (/\b(khong (muon |duoc |cho |can )?(spoil|spoiler)|tranh (spoil|spoiler)|dung (spoil|spoiler|tiet lo)|no spoilers?)\b/.test(t)) return false;
    if (/\b(cho phep (spoil|spoiler)|spoil (di|thoai mai)|co the spoil|khong ngai (spoil|spoiler))\b/.test(t)) return true;
  }
  return false;
}
export function planLookup(message, history=[], pack=[]) {
  const q=norm(message);
  const allowSpoilers=spoilerAllowed(message,history);
  let title=titleMatches(message,pack);
  // Resolve follow-up references only from recent user turns in the same chat.
  if (!title && (TIME.test(q)||PLOT.test(q)||/\b(phim nay|phim do|phan nay|phan do|no)\b/.test(q))) {
    for (const turn of [...history].reverse().slice(0,6)) {
      if (turn.role==="user" && (title=titleMatches(turn.text,pack))) break;
    }
  }
  const release=TIME.test(q);
  const plot=PLOT.test(q);
  const recentTitle=title && /Doomsday|Secret Wars|Brand New Day|Born Again|First Steps|Thunderbolts/.test(title);
  if (!release && !(title && plot) && !recentTitle) return {title,allowSpoilers,topic:"none",query:null};
  // Restrict network search to Marvel and fixed, non-personal terms. No user text.
  const topic=release?"release":plot&&allowSpoilers?"plot":"news";
  const subject=title?'"'+title.replace(/["<>]/g,"")+'"':'"Marvel Studios"';
  const keywords=topic==="release"?"(lịch chiếu OR chiếu sớm OR khởi chiếu OR release date OR premiere) Việt Nam":topic==="plot"?"(review OR plot OR post-credit OR interview)":"(news OR trailer OR Marvel Studios)";
  return {title,allowSpoilers,topic,query:subject+" "+keywords+" when:60d"};
}
const TRUSTED_NEWS=/(vnexpress|ngoi sao|moveek|cinestar|galaxy cinema|cgv|lotte cinema|disney|marvel(?: studios)?|variety|hollywood reporter|deadline|entertainment weekly|fpt|tuoi tre|thanh nien|dan tri)/;
export function parseNewsRss(xml, plan, now=Date.now()) {
  const items=[];
  const seen=new Set();
  if (typeof xml!=="string"||xml.length>1_500_000) return items;
  for (const m of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const get=(tag)=>new RegExp("<"+tag+"\\b[^>]*>([\\s\\S]*?)<\\/"+tag+">","i").exec(m[1])?.[1]||"";
    const title=safeStr(get("title"),180), publisher=safeStr(get("source"),80);
    const url=get("link").trim().replace(/&amp;/g,"&");
    const ts=Date.parse(get("pubDate"));
    if (!title||!publisher||!/^https:\/\/news\.google\.com\/(?:rss\/)?articles\/[A-Za-z0-9_-]+(?:\?[^<>\s]*)?$/.test(url)||!Number.isFinite(ts)||ts>now+86400000||ts<now-60*86400000) continue;
    const q=norm(title), p=norm(publisher);
    if (!TRUSTED_NEWS.test(p)) continue; // known publishers, still not official confirmation
    if (plan.title) {
      const alias=ALIASES.find(x=>x[0]===plan.title);
      if (!(contains(q,norm(plan.title))||alias?.[1].some(a=>contains(q,a)))) continue;
    } else if (!/\b(marvel|avengers|mcu|spider-man|doomsday|secret wars)\b/.test(q)) continue;
    if (!plan.allowSpoilers && SPOILER.test(q)) continue;
    if (plan.topic==="release"&&!/\b(chieu|khai chieu|khoi chieu|release|premiere|screening|theaters|rap|phat hanh|cong chieu|dat ve|ve xem phim)\b/.test(q)) continue;
    if (seen.has(q)||seen.has(url)) continue;
    seen.add(q);seen.add(url);
    const rumor=/\b(rumou?r|leak|speculation|reportedly|tin don|gia thuyet)\b/.test(q);
    items.push({id:"live:"+url,title,summary:"Tiêu đề bản tin (không phải toàn văn): "+title,url,sourceName:publisher+" qua Google News",sourceType:rumor?"community_rumor":"news",universe:"Marvel",topic:plan.topic==="release"?"Lịch phát hành":"Tin tức",publishedAt:new Date(ts).toISOString().slice(0,10)});
  }
  return items.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)).slice(0,4);
}
export function createLiveLookup(fetcher, timeoutMs=4000) {
  const cache=new Map(), inflight=new Map();
  return async function lookup(plan, now=Date.now()) {
    if (!plan.query) return {status:"not_needed",items:[]};
    const key=plan.query+"|"+plan.allowSpoilers;
    const previous=cache.get(key);
    if (previous&&now-previous.at<(previous.items.length?10*60_000:60_000)) return {status:previous.items.length?"cached":"no_result",items:previous.items};
    if (inflight.has(key)) return inflight.get(key);
    const task=(async()=>{
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),timeoutMs);
      try {
        const url="https://news.google.com/rss/search?q="+encodeURIComponent(plan.query)+"&hl=vi&gl=VN&ceid=VN:vi";
        const response=await fetcher(url,{signal:controller.signal,headers:{"Accept":"application/rss+xml, application/xml, text/xml"},redirect:"error"});
        if (!response.ok) throw Error("rss_http");
        const items=parseNewsRss(await response.text(),plan,now);
        if (cache.size>=48) cache.delete(cache.keys().next().value);
        cache.set(key,{at:now,items});
        return {status:items.length?"live":"no_result",items};
      } catch {
        return {status:"unavailable",items:[]};
      } finally {clearTimeout(timer);}
    })();
    inflight.set(key,task);
    try{return await task;}finally{inflight.delete(key);}
  };
}
export function normalizeSource(item) {
  const title=safeStr(item.title,180), summary=safeStr(item.summary,340);
  const name=safeStr(item.sourceName,80);
  let type=item.sourceType;
  // A metadata API and a trade press outlet are not official Marvel announcements.
  if (name==="TMDB Official API") type="reference";
  if (/variety|thedirect/i.test(name)&&type==="official") type="news";
  return {...item,title,summary,sourceName:name,sourceType:type,sourceDateMeaning:name==="TMDB Official API"?"ngày phát hành trong dữ liệu TMDB, KHÔNG phải ngày xuất bản/xác minh": "ngày nguồn ghi nhận"};
}
export function selectKnowledge(message, plan, retrieved, live, now=new Date()) {
  const date=vietnamDate(now);
  const title=plan.title;
  const isDoomsday=title==="Avengers: Doomsday";
  // Point-in-time correctness: do not bring future observations into old-date tests.
  const verified=isDoomsday&&plan.topic!=="plot"?VERIFIED_RELEASE_EVENTS.filter(i=>(i.availableOn||i.observedOn)<=date && i.publishedAt<=date):[];
  const safe=(item)=>plan.allowSpoilers||!SPOILER.test(norm(item.title+" "+item.summary));
  const normalized=retrieved.map(normalizeSource).filter(safe);
  const candidates=[...verified,...live.items.map(normalizeSource).filter(safe),...normalized];
  const unique=new Map();
  for(const item of candidates) if(item?.url&&/^https:\/\//.test(item.url)&&item.title&&!unique.has(item.url)) unique.set(item.url,item);
  return [...unique.values()].slice(0,6);
}
export function timeInstructions(now, plan, liveStatus, packUpdatedAt) {
  return [
    "Ngày hệ thống máy chủ tại Việt Nam (Asia/Ho_Chi_Minh): "+vietnamDate(now)+".",
    "Ngày khởi chiếu chính thức, suất chiếu sớm, premiere/fan screening, phát hành quốc tế và phát hành tại Việt Nam là các sự kiện khác nhau. Không bao giờ phủ nhận người dùng đã xem phim chỉ vì ngày khởi chiếu chính thức còn ở tương lai; hỏi về suất chiếu sớm nếu thiếu chứng cứ. Không chế giễu hoặc gọi họ là người du hành thời gian.",
    "Khi các nguồn mâu thuẫn về ngày/trạng thái, ưu tiên thông báo gốc của hãng và lịch rạp cụ thể theo quốc gia, tiếp đến bản tin có ngày. TMDB/Wikipedia/tin đồn không phải xác nhận chính thức. Ngày bài báo không nhất thiết là ngày sự kiện. Nếu không xác minh được, nói rõ chưa xác minh và vẫn bàn luận dựa trên lời người dùng như trải nghiệm họ kể chứ không coi là canon.",
    "Tình trạng tra cứu bản tin miễn phí: "+liveStatus+"; knowledge pack cập nhật: "+(packUpdatedAt||"không rõ")+". Bản tin là tiêu đề tóm tắt, không được bịa nội dung bài hoặc nói đã đọc toàn văn. Không nói đã tra cứu thành công nếu unavailable/no_result/not_needed.",
    "Chế độ spoiler: "+(plan.allowSpoilers?"cho phép thảo luận spoiler theo yêu cầu hiện tại; phân biệt tình tiết đã xác minh với giả thuyết.":"không tiết lộ bất ngờ hoặc post-credit/cái chết; hỏi trước khi bàn chi tiết. Người dùng có thể nói 'cho phép spoiler' hoặc 'không spoiler'."),
    "Luôn ưu tiên dữ liệu đáng tin đã được kiểm chứng hơn kiến thức cũ và không bịa kết luận. Chỉ nêu nguồn thực được cung cấp."
  ].join("\n");
}
