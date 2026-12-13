// Runner for 100-Question J.A.R.V.I.S. Marvel Knowledge Test Suite
// Usage: node tests/run-jarvis-knowledge-qa.mjs [--limit=10] [--delay=4500] [--endpoint=https://swycpuuwxshwisjrbfbu.supabase.co/functions/v1/jarvis-chat]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QA_PATH = path.join(__dirname, 'jarvis-marvel-100-qa.json');
const DEFAULT_ENDPOINT = 'https://swycpuuwxshwisjrbfbu.supabase.co/functions/v1/jarvis-chat';
const SUPABASE_ANON = 'sb_publishable_YzxoP-HbS9V9Q_RmaEur0G';

const args = Object.fromEntries(
  process.argv.slice(2).map(a => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? 'true'];
  })
);

const endpoint = args.endpoint || DEFAULT_ENDPOINT;
const limit = Number(args.limit || 100);
const delayMs = Number(args.delay || 4500); // Free tier safe pacing (~13 RPM)

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function checkHealth() {
  try {
    const r = await fetch(endpoint, { method: 'GET', headers: { apikey: SUPABASE_ANON } });
    if (!r.ok) return { ok: false, status: r.status };
    return await r.json();
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

async function askJarvis(question) {
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON,
      'Authorization': 'Bearer ' + SUPABASE_ANON
    },
    body: JSON.stringify({ message: question, history: [], useSearch: true })
  });
  if (!resp.ok) {
    let err = `HTTP ${resp.status}`;
    try { const j = await resp.json(); if (j?.message) err += `: ${j.message}`; } catch {}
    return { ok: false, status: resp.status, error: err, text: '', sources: [] };
  }
  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buf = '', text = '', sources = [], meta = {};
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split(/\r?\n/);
    buf = lines.pop() || '';
    for (const l of lines) {
      if (!l.startsWith('data:')) continue;
      try {
        const evt = JSON.parse(l.slice(5).trim());
        if (evt.text) text += evt.text;
        if (evt.sources) sources = evt.sources;
        if (evt.meta) meta = evt.meta;
      } catch {}
    }
  }
  return { ok: true, status: 200, text, sources, meta };
}

function gradeAnswer(item, text) {
  const norm = text.toLowerCase();
  const mustOk = !item.mustAny || item.mustAny.some(kw => norm.includes(kw.toLowerCase()));
  const forbidHit = (item.forbidden || []).filter(fb => norm.includes(fb.toLowerCase()));
  const styleOk = !['thưa ngài', 'chủ nhân'].some(bad => norm.includes(bad));
  const pass = mustOk && forbidHit.length === 0 && styleOk && text.trim().length >= 20;
  return { pass, mustOk, forbidHit, styleOk };
}

async function main() {
  const items = JSON.parse(fs.readFileSync(QA_PATH, 'utf8'));
  const health = await checkHealth();
  console.log('Health check:', health);
  if (!health?.ok || !health?.configured) {
    console.log(`BLOCKED: J.A.R.V.I.S. Edge Function chưa triển khai hoặc chưa cấu hình GEMINI_API_KEY. Đã chuẩn bị sẵn ${items.length} câu hỏi chuẩn.`);
    process.exit(2);
  }

  const slice = items.slice(0, limit);
  const results = [];
  let passCount = 0, failCount = 0, blockedCount = 0;

  for (let i = 0; i < slice.length; i++) {
    const item = slice[i];
    const res = await askJarvis(item.q);
    if (!res.ok) {
      blockedCount++;
      results.push({ id: item.id, category: item.category, status: 'BLOCKED', error: res.error });
      console.log(`[${i + 1}/${slice.length}] ${item.id} BLOCKED (${res.error})`);
      if (res.status === 429) {
        console.log('Quota/Rate limit reached — stopping batch cleanly to avoid waste.');
        break;
      }
    } else {
      const g = gradeAnswer(item, res.text);
      if (g.pass) passCount++; else failCount++;
      results.push({
        id: item.id,
        category: item.category,
        status: g.pass ? 'PASS' : 'FAIL',
        mustOk: g.mustOk,
        forbidHit: g.forbidHit,
        styleOk: g.styleOk,
        sourcesCount: res.sources.length,
        preview: res.text.slice(0, 180)
      });
      console.log(`[${i + 1}/${slice.length}] ${item.id} (${item.category}): ${g.pass ? 'PASS' : 'FAIL'}`);
    }
    if (i < slice.length - 1) await sleep(delayMs);
  }

  const summary = {
    totalBenchmark: items.length,
    attempted: results.length,
    pass: passCount,
    fail: failCount,
    blocked: blockedCount,
    notTested: items.length - results.length,
    passRateExecutedPct: (passCount + failCount) > 0 ? Number(((passCount / (passCount + failCount)) * 100).toFixed(1)) : 0,
    model: health.model,
    timestamp: new Date().toISOString(),
    results
  };
  const outPath = path.join(__dirname, 'jarvis-knowledge-qa-results.json');
  fs.writeFileSync(outPath, JSON.stringify(summary, null, 2));
  console.log('Saved results to', outPath);
}

main().catch(e => { console.error(e); process.exit(1); });
