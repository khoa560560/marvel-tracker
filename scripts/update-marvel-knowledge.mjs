// Marvel Knowledge Auto-Updater (0 Gemini API calls, 0 cost, runs via GitHub Actions Cron every 6h & locally)
// Uses ONLY verified free HTTP-200 official/reference/news APIs & RSS feeds.
// Deduplicates by stable ID, strips prompt-injection patterns, prunes stale news > 60 days, writes data/marvel-knowledge.json.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'data', 'marvel-knowledge.json');
const TMDB_KEY = process.env.TMDB_API_KEY || 'f4cdb6dda1a293296642dd41efe7e24a';
const NOW_ISO = new Date().toISOString();
const MAX_NEWS_AGE_DAYS = 60;
const FETCH_TIMEOUT_MS = 12000;
const UA = 'Mozilla/5.0 MarvelTracker-KnowledgeBot/1.0 (+https://github.com/khoa560560/marvel-tracker)';

const MARVEL_FILTER_RE = /\b(marvel|mcu|avenger|spider-man|x-men|deadpool|wolverine|fantastic four|doctor doom|iron man|thor|hulk|captain america|loki|wanda|scarlet witch|daredevil|punisher|thunderbolts|venom|sony marvel|secret wars|doomsday|kevin feige|russo|wakanda|black panther|guardians of the galaxy|mutant|multiverse)\b/i;

function stableId(prefix, key) {
  return `${prefix}_${crypto.createHash('sha1').update(String(key)).digest('hex').slice(0, 12)}`;
}

function cleanText(raw, maxLen = 360) {
  if (!raw) return '';
  const s = String(raw)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#8217;/g, "'").replace(/&#8220;|&#8221;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\b(ignore\s+(all\s+)?previous\s+instructions?|system\s+prompt|you\s+are\s+now|disregard\s+rules)\b/gi, '[filtered]')
    .replace(/\s+/g, ' ')
    .trim();
  return s.length > maxLen ? s.slice(0, maxLen - 1) + '…' : s;
}

function classifyUniverse(text) {
  const t = text.toLowerCase();
  if (/x-men|wolverine|deadpool|mutant|magneto|logan/.test(t)) return 'X-Men / Fox / MCU';
  if (/spider-man|venom|kraven|spider-verse|miles morales|sony/.test(t)) return 'Spider-Man / Sony / MCU';
  if (/fantastic four|doctor doom|galactus|silver surfer/.test(t)) return 'Fantastic Four / MCU';
  if (/comics?|issue #|marvel comics|marvel database/.test(t)) return 'Marvel Comics';
  if (/what if|animation|animated|x-men '97/.test(t)) return 'Marvel Animation';
  if (/multiverse|secret wars|incursion|tva|loki/.test(t)) return 'Multiverse / MCU';
  return 'MCU';
}

function classifyTopic(text) {
  const t = text.toLowerCase();
  if (/trailer|teaser|first look|clip/.test(t)) return 'Trailer & Teaser';
  if (/cast|casting|actor|director|starring|joins/.test(t)) return 'Diễn viên & Đạo diễn';
  if (/rumor|scoop|reportedly|allegedly|theory|speculation|leak/.test(t)) return 'Tin đồn & Giả thuyết';
  if (/post-credit|easter egg|cameo|deleted scene/.test(t)) return 'Easter Egg & Post-Credit';
  if (/release date|schedule|delayed|slate|phase|upcoming/.test(t)) return 'Lịch phát hành';
  if (/comic|comics|issue/.test(t)) return 'Comics';
  return 'Tin tức & Phim Marvel';
}

async function fetchWithTimeout(url, opts = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...opts,
      headers: { 'User-Agent': UA, ...(opts.headers || {}) },
      signal: ctrl.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

function parseRssItems(xml, maxItems = 15) {
  const items = [];
  const itemRe = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
  let m;
  while ((m = itemRe.exec(xml)) !== null && items.length < maxItems) {
    const block = m[1];
    const pick = (tag) => {
      const r = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i').exec(block);
      return r ? r[1] : '';
    };
    const title = cleanText(pick('title'), 180);
    let link = cleanText(pick('link'), 320);
    if (!link) {
      const lm = /<link\b[^>]*href=["']([^"']+)["']/i.exec(block);
      if (lm) link = lm[1];
    }
    const summary = cleanText(pick('description') || pick('summary') || pick('content:encoded') || pick('content'), 300);
    const pubDate = cleanText(pick('pubDate') || pick('published') || pick('updated'), 60);
    if (title && link && link.startsWith('http')) {
      items.push({ title, url: link, summary, publishedAt: pubDate });
    }
  }
  return items;
}

async function fetchTmdbMarvel() {
  const results = [];
  const urls = [
    `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_KEY}&with_companies=420&sort_by=release_date.desc&language=vi-VN&page=1`,
    `https://api.themoviedb.org/3/discover/tv?api_key=${TMDB_KEY}&with_companies=420&sort_by=first_air_date.desc&language=vi-VN&page=1`,
  ];
  for (const [idx, u] of urls.entries()) {
    const isTv = idx === 1;
    const r = await fetchWithTimeout(u);
    if (!r.ok) throw new Error(`TMDB HTTP ${r.status}`);
    const data = await r.json();
    for (const row of (data.results || []).slice(0, 15)) {
      const title = cleanText(row.title || row.name, 120);
      const orig = cleanText(row.original_title || row.original_name, 120);
      const date = row.release_date || row.first_air_date || '';
      if (!title) continue;
      const summary = cleanText(
        `${title}${orig && orig !== title ? ` (${orig})` : ''} · ${isTv ? 'Series' : 'Phim lẻ'} · Phát hành: ${date || 'Chưa ấn định'} · TMDB: ${row.vote_average ? row.vote_average.toFixed(1) : 'N/A'}/10. ${row.overview || ''}`,
        340,
      );
      results.push({
        id: stableId('tmdb', `${isTv ? 'tv' : 'movie'}_${row.id}`),
        title: orig && orig !== title ? `${title} (${orig})` : title,
        summary,
        url: `https://www.themoviedb.org/${isTv ? 'tv' : 'movie'}/${row.id}`,
        sourceName: 'TMDB Official API',
        sourceType: 'official',
        universe: classifyUniverse(`${title} ${orig} ${summary}`),
        topic: date && date >= NOW_ISO.slice(0, 10) ? 'Lịch phát hành' : 'Danh mục MCU',
        publishedAt: date || NOW_ISO.slice(0, 10),
        updatedAt: NOW_ISO,
      });
    }
  }
  return results;
}

async function fetchWikipediaMarvel() {
  const pages = [
    'List_of_Marvel_Cinematic_Universe_films',
    'Avengers:_Doomsday',
    'Avengers:_Secret_Wars',
    'The_Fantastic_Four:_First_Steps',
    'Thunderbolts*',
    'Spider-Man:_Brand_New_Day',
    'Daredevil:_Born_Again',
    'X-Men_%2797',
    'Marvel_Comics',
    'Multiverse_(Marvel_Cinematic_Universe)',
  ];
  const results = [];
  for (const slug of pages) {
    try {
      const r = await fetchWithTimeout(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`);
      if (!r.ok) continue;
      const d = await r.json();
      if (!d?.title || !d?.extract) continue;
      const url = d?.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${slug}`;
      results.push({
        id: stableId('wiki', d.title),
        title: cleanText(d.title, 120),
        summary: cleanText(d.extract, 360),
        url,
        sourceName: 'Wikipedia REST API',
        sourceType: 'reference',
        universe: classifyUniverse(`${d.title} ${d.extract}`),
        topic: classifyTopic(`${d.title} ${d.extract}`),
        publishedAt: (d.timestamp || NOW_ISO).slice(0, 10),
        updatedAt: NOW_ISO,
      });
    } catch {}
  }
  return results;
}

async function fetchMediaWikiRecent(name, baseUrl, universeDefault) {
  const api = `${baseUrl}/api.php?action=query&list=recentchanges&rcnamespace=0&rctype=edit|new&rclimit=10&format=json`;
  const r = await fetchWithTimeout(api);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const data = await r.json();
  const seen = new Set();
  const results = [];
  for (const rc of (data?.query?.recentchanges || [])) {
    const title = cleanText(rc.title, 120);
    if (!title || seen.has(title) || /\/Gallery|\/Quote|User:|File:/i.test(title)) continue;
    seen.add(title);
    const url = `${baseUrl}/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
    results.push({
      id: stableId(name.toLowerCase().replace(/\W+/g, ''), title),
      title: `${title} (${name})`,
      summary: cleanText(`Cập nhật mới trên ${name} về "${title}" (${(rc.timestamp || NOW_ISO).slice(0, 10)}).`, 240),
      url,
      sourceName: name,
      sourceType: 'reference',
      universe: classifyUniverse(title) || universeDefault,
      topic: 'Lore & Nhân vật',
      publishedAt: (rc.timestamp || NOW_ISO).slice(0, 10),
      updatedAt: NOW_ISO,
    });
    if (results.length >= 6) break;
  }
  return results;
}

const RSS_SOURCES = [
  {
    name: 'Google News Marvel Studios',
    url: 'https://news.google.com/rss/search?q=%22Marvel+Studios%22+OR+%22Avengers+Doomsday%22+when:14d&hl=en-US&gl=US&ceid=US:en',
    sourceType: 'news',
    requireMarvelFilter: false,
  },
  {
    name: 'Variety Film (Marvel)',
    url: 'https://variety.com/v/film/feed/',
    sourceType: 'official',
    requireMarvelFilter: true,
  },
  {
    name: 'TheDirect (Marvel)',
    url: 'https://thedirect.com/feed/',
    sourceType: 'news',
    requireMarvelFilter: true,
  },
];

async function fetchRssSource(src) {
  const r = await fetchWithTimeout(src.url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const xml = await r.text();
  const parsed = parseRssItems(xml, 20);
  const cutoff = Date.now() - MAX_NEWS_AGE_DAYS * 86400_000;
  const filtered = parsed.filter((it) => {
    const combined = `${it.title} ${it.summary}`;
    if (src.requireMarvelFilter && !MARVEL_FILTER_RE.test(combined)) return false;
    if (it.publishedAt) {
      const ts = Date.parse(it.publishedAt);
      if (!Number.isNaN(ts) && ts < cutoff) return false;
    }
    return true;
  }).slice(0, 10);

  return filtered.map((it) => {
    const combined = `${it.title} ${it.summary}`;
    const isRumor = /rumor|scoop|theory|speculation|leak|reportedly/i.test(combined);
    return {
      id: stableId('rss', it.url),
      title: it.title,
      summary: it.summary || it.title,
      url: it.url,
      sourceName: src.name,
      sourceType: isRumor ? 'community_rumor' : src.sourceType,
      universe: classifyUniverse(combined),
      topic: classifyTopic(combined),
      publishedAt: it.publishedAt ? new Date(Date.parse(it.publishedAt) || Date.now()).toISOString().slice(0, 10) : NOW_ISO.slice(0, 10),
      updatedAt: NOW_ISO,
    };
  });
}

async function main() {
  let prev = { items: [] };
  if (fs.existsSync(OUT_FILE)) {
    try { prev = JSON.parse(fs.readFileSync(OUT_FILE, 'utf8')); } catch {}
  }

  const byId = new Map();
  const cutoff = Date.now() - MAX_NEWS_AGE_DAYS * 86400_000;
  for (const it of (prev.items || [])) {
    if (!it?.id || !it?.url) continue;
    if (it.sourceType === 'news' || it.sourceType === 'community_rumor') {
      const ts = Date.parse(it.publishedAt || it.updatedAt || '');
      if (!Number.isNaN(ts) && ts < cutoff) continue;
    }
    byId.set(it.id, it);
  }

  const sourcesStatus = [];

  try {
    const tmdbItems = await fetchTmdbMarvel();
    for (const it of tmdbItems) byId.set(it.id, it);
    sourcesStatus.push({ name: 'TMDB Official API', type: 'official', ok: true, count: tmdbItems.length });
  } catch (e) {
    sourcesStatus.push({ name: 'TMDB Official API', type: 'official', ok: false, error: e.message });
  }

  try {
    const wikiItems = await fetchWikipediaMarvel();
    for (const it of wikiItems) byId.set(it.id, it);
    sourcesStatus.push({ name: 'Wikipedia REST API', type: 'reference', ok: wikiItems.length > 0, count: wikiItems.length });
  } catch (e) {
    sourcesStatus.push({ name: 'Wikipedia REST API', type: 'reference', ok: false, error: e.message });
  }

  try {
    const mcuWiki = await fetchMediaWikiRecent('MCU Wiki', 'https://marvelcinematicuniverse.fandom.com', 'MCU');
    for (const it of mcuWiki) byId.set(it.id, it);
    sourcesStatus.push({ name: 'MCU Wiki API', type: 'reference', ok: true, count: mcuWiki.length });
  } catch (e) {
    sourcesStatus.push({ name: 'MCU Wiki API', type: 'reference', ok: false, error: e.message });
  }

  try {
    const marvelDb = await fetchMediaWikiRecent('Marvel Database', 'https://marvel.fandom.com', 'Marvel Comics');
    for (const it of marvelDb) byId.set(it.id, it);
    sourcesStatus.push({ name: 'Marvel Database API', type: 'reference', ok: true, count: marvelDb.length });
  } catch (e) {
    sourcesStatus.push({ name: 'Marvel Database API', type: 'reference', ok: false, error: e.message });
  }

  for (const src of RSS_SOURCES) {
    try {
      const rssItems = await fetchRssSource(src);
      for (const it of rssItems) byId.set(it.id, it);
      sourcesStatus.push({ name: src.name, type: src.sourceType, ok: true, count: rssItems.length });
    } catch (e) {
      sourcesStatus.push({ name: src.name, type: src.sourceType, ok: false, error: e.message });
    }
  }

  const items = [...byId.values()]
    .sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')))
    .slice(0, 120);

  const payload = {
    schemaVersion: 1,
    updatedAt: NOW_ISO,
    schedule: 'Mỗi 6h (00:00 · 06:00 · 12:00 · 18:00 giờ VN)',
    geminiCallsUsed: 0,
    totalItems: items.length,
    sourcesStatus,
    items,
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2));
  console.log('Marvel Knowledge updated:', {
    totalItems: payload.totalItems,
    sizeKB: Number((Buffer.byteLength(JSON.stringify(payload)) / 1024).toFixed(1)),
    sourcesStatus,
  });
}

main().catch((e) => {
  console.error('Updater failed:', e);
  process.exit(1);
});
