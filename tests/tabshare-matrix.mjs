/**
 * Chrome & Coc Coc WebRTC Tab Share Matrix Suite (Marvel & T1)
 * Usage:
 *   node tests/tabshare-matrix.mjs chrome
 *   node tests/tabshare-matrix.mjs coccoc
 *
 * Strict reporting: distinguishes FIRST_ATTEMPT_PASS vs SLOW_OR_RETRY (never marks absolute PASS if first connect fails).
 * Exits with 1 and names every step that did not work.
 */
import http from 'http';
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const ROOT = path.resolve(process.cwd());
const VALID_WEBM = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.480p.vp9.webm';
const VALID_YT = 'https://www.youtube.com/watch?v=M7lc1UVf-VE';

function startServer(port) {
  const mime = { '.html':'text/html;charset=utf-8', '.js':'application/javascript;charset=utf-8', '.css':'text/css;charset=utf-8', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.png':'image/png', '.ico':'image/x-icon', '.webmanifest':'application/manifest+json' };
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent((req.url || '/').split('?')[0]);
    const p = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  return new Promise(resolve => server.listen(port, '127.0.0.1', () => resolve(server)));
}

const INSTRUMENT_RTC = () => {
  window.__qaPcs = [];
  const Orig = window.RTCPeerConnection;
  window.RTCPeerConnection = function (...args) { const pc = new Orig(...args); window.__qaPcs.push(pc); return pc; };
  window.RTCPeerConnection.prototype = Orig.prototype;
  Object.setPrototypeOf(window.RTCPeerConnection, Orig);
};

const SYNTHETIC_GDM = () => {
  if (!navigator.mediaDevices) navigator.mediaDevices = {};
  navigator.mediaDevices.getDisplayMedia = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 640; canvas.height = 360;
    const ctx = canvas.getContext('2d');
    let f = 0;
    const iv = setInterval(() => {
      f++; ctx.fillStyle = '#080809'; ctx.fillRect(0, 0, 640, 360);
      ctx.fillStyle = '#E4002B'; ctx.fillRect((f * 14) % 580, 130, 56, 56);
    }, 50);
    const stream = canvas.captureStream(20);
    const vt = stream.getVideoTracks()[0];
    const origStop = vt.stop.bind(vt);
    vt.stop = () => { clearInterval(iv); origStop(); };
    vt.getSettings = () => ({ width: 640, height: 360, frameRate: 20, displaySurface: 'browser' });
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ac.createOscillator(); const g = ac.createGain(); g.gain.value = 0.08; osc.frequency.value = 440;
    const dest = ac.createMediaStreamDestination(); osc.connect(g); g.connect(dest); osc.start();
    const at = dest.stream.getAudioTracks()[0];
    const origAStop = at.stop.bind(at);
    at.stop = () => { try { osc.stop(); ac.close(); } catch {} origAStop(); };
    stream.addTrack(at);
    return stream;
  };
};

async function probeViewer(page) {
  return page.evaluate(async () => {
    const v = document.querySelector('video');
    if (!v || !v.srcObject) return { status: 'FAIL_NO_STREAM', ok: false };
    const st = v.srcObject;
    const t1 = v.currentTime;
    await new Promise(r => setTimeout(r, 1500));
    const t2 = v.currentTime;
    let audioBytes = 0, videoBytes = 0, rtcState = 'unknown';
    const pc = (window.__qaPcs || []).filter(p => p && p.connectionState !== 'closed').pop();
    if (pc) {
      rtcState = pc.connectionState;
      try {
        const rep = await pc.getStats();
        rep.forEach(s => {
          if (s.type === 'inbound-rtp' && s.kind === 'audio') audioBytes += (s.bytesReceived || 0);
          if (s.type === 'inbound-rtp' && s.kind === 'video') videoBytes += (s.bytesReceived || 0);
        });
      } catch {}
    }
    const ok = v.videoWidth > 0 && t2 > t1 + 0.1 && st.getAudioTracks().length > 0 && audioBytes > 0 && rtcState === 'connected';
    return { status: ok ? 'FIRST_ATTEMPT_PASS' : (rtcState === 'connecting' ? 'SLOW_CONNECTING' : 'FAIL'), ok, w: v.videoWidth, h: v.videoHeight, videoBytes, audioBytes, rtcState };
  });
}

const skipIntro = async p => {
  const b = p.locator('button', { hasText: /Bỏ qua/i });
  if (await b.isVisible().catch(() => false)) await b.click();
};
const dock = async p => {
  if (!(await p.locator('.mh-dock').count())) await p.locator('.mh-film').click();
  return p.locator('.mh-dock');
};
const press = async (p, name) => (await dock(p)).getByRole('button', { name, exact: true }).click();

// T1 has a lobby and tabs. Marvel opens at once and friends come in through the invite link.
const FLOWS = {
  t1: {
    async create(p, url) {
      await p.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await p.getByRole('button', { name: /Rạp 3D/i }).click();
      await p.locator('button', { hasText: /T1 Esports/i }).click();
      await p.locator('input[placeholder*="Fan"]').first().fill('Host_t1');
      await p.locator('button', { hasText: /Tạo phòng/i }).click();
      await p.waitForTimeout(1000);
      await skipIntro(p);
      const code = (await p.locator('button', { hasText: /Mã:\s*T1-\d+/i }).innerText()).match(/T1-\d+/i)[0];
      return `?room=${code}&theme=t1`;
    },
    async join(p, url, name, seat) {
      await p.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await p.locator('input[placeholder*="Fan"]').first().fill(name);
      const sb = p.locator(`button[title="Ghế ${seat}"]`);
      if (await sb.count()) await sb.click();
      await p.locator('button', { hasText: /Vào xem phòng/i }).click();
      await p.waitForTimeout(1800);
      await skipIntro(p);
    },
    async live(p) {
      await p.locator('button', { hasText: /^PHÁT PHIM$/i }).first().click();
      await p.locator('button', { hasText: /Live Tab|Chiếu từ tab/i }).first().click();
    },
    async link(p, url) {
      await p.locator('input[placeholder*="Dán link YouTube"]').fill(url);
      await p.locator('button[type="submit"]', { hasText: /^Phát$/ }).click();
    },
    async reconnect(p) {
      await p.locator('button', { hasText: /^PHÁT PHIM$/i }).first().click();
      const rb = p.locator('button', { hasText: /Kết nối lại/i }).first();
      if (await rb.isVisible().catch(() => false)) await rb.click();
    },
    stop: p => p.locator('button', { hasText: /Dừng chiếu/i }).first().click()
  },
  marvel: {
    async create(p, url) {
      await p.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async t => { window.copied = t; } } }));
      await this.join(p, url + '?cinema=marvel');
      await press(p, 'Mời bạn / Xem chung');
      await p.waitForFunction(() => window.copied);
      return new URL(await p.evaluate(() => window.copied)).search;
    },
    async join(p, url) {
      await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await p.locator('.mh-hall[data-state=ready]').waitFor({ timeout: 25000 });
      await p.waitForTimeout(1800);
    },
    live: p => press(p, 'Live Tab / Màn hình'),
    async link(p, url) {
      await (await dock(p)).getByLabel('Link phim').fill(url);
      await press(p, 'Phát');
    },
    reconnect: p => press(p, 'Kết nối lại màn chiếu'),
    stop: p => press(p, 'Dừng chiếu')
  }
};

async function runTheme(browser, baseUrl, theme) {
  const res = { theme, pageErrors: [] }, flow = FLOWS[theme];
  const hostCtx = await browser.newContext({ viewport: { width: 1366, height: 850 } });
  const v1Ctx = await browser.newContext({ viewport: { width: 1366, height: 850 } });
  const v2Ctx = await browser.newContext({ viewport: { width: 1366, height: 850 } });
  const host = await hostCtx.newPage();
  const v1 = await v1Ctx.newPage();
  const v2 = await v2Ctx.newPage();
  for (const [tag, p] of [['H', host], ['V1', v1], ['V2', v2]]) {
    p.on('pageerror', e => res.pageErrors.push(`${tag}:${e.message}`));
    await p.addInitScript(INSTRUMENT_RTC);
  }
  await host.addInitScript(SYNTHETIC_GDM);

  try {
    const query = await flow.create(host, baseUrl);
    res.roomCode = new URLSearchParams(query).get('room');
    await flow.join(v1, baseUrl + query, `V1_${theme}`, 'D05');
    await flow.join(v2, baseUrl + query, `V2_${theme}`, 'D07');

    await flow.live(host);
    await host.waitForTimeout(5000);
    res.v1FirstAttempt = await probeViewer(v1);
    res.v2FirstAttempt = await probeViewer(v2);

    // Late Joiner
    const v3Ctx = await browser.newContext({ viewport: { width: 1366, height: 850 } });
    const v3 = await v3Ctx.newPage();
    await v3.addInitScript(INSTRUMENT_RTC);
    await flow.join(v3, baseUrl + query, `V3_${theme}`, 'D04');
    await v3.waitForTimeout(3500);
    res.v3LateJoiner = await probeViewer(v3);
    await v3Ctx.close();

    // Offline & Reconnect
    await v1Ctx.setOffline(true);
    await v1.waitForTimeout(2200);
    await v1Ctx.setOffline(false);
    await v1.waitForTimeout(1500);
    await flow.reconnect(v1);
    await v1.waitForTimeout(4500);
    res.v1Reconnect = await probeViewer(v1);

    // Switch Tab -> Link -> Tab -> Stop
    await flow.link(host, theme === 't1' ? VALID_YT : VALID_WEBM);
    await host.waitForTimeout(3000);
    res.switchedToLink = theme === 't1'
      ? await v1.evaluate(() => Boolean(document.querySelector('iframe')?.src.includes('M7lc1UVf-VE')))
      : await v1.evaluate(url => { const v = document.querySelector('video'); return Boolean(v?.videoWidth > 0 && v.currentSrc === url); }, VALID_WEBM);

    await flow.live(host);
    await host.waitForTimeout(5000);
    res.switchedBackToTab = { v1: await probeViewer(v1), v2: await probeViewer(v2) };

    await flow.stop(host);
    await host.waitForTimeout(1200);
    res.stopClean = {
      host: await host.evaluate(() => !document.querySelector('video')),
      v1: await v1.evaluate(() => !document.querySelector('video')),
      v2: await v2.evaluate(() => !document.querySelector('video'))
    };
  } finally {
    await v2Ctx.close();
    await v1Ctx.close();
    await hostCtx.close();
  }
  return res;
}

// Every step that did not work, by name.
const failures = r => [
  ...Object.entries({ v1FirstAttempt: r.v1FirstAttempt, v2FirstAttempt: r.v2FirstAttempt, v3LateJoiner: r.v3LateJoiner, v1Reconnect: r.v1Reconnect,
    'back to tab v1': r.switchedBackToTab.v1, 'back to tab v2': r.switchedBackToTab.v2 }).filter(([, p]) => !p.ok).map(([k, p]) => `${k}: ${p.status}`),
  ...(r.switchedToLink ? [] : ['switchedToLink']),
  ...Object.entries(r.stopClean).filter(([, ok]) => !ok).map(([k]) => `stopClean ${k}`),
  ...r.pageErrors
].map(x => `${r.theme} ${x}`);

const name = process.argv[2] || 'chrome';
const execPath = name === 'coccoc'
  ? 'C:\\Program Files\\CocCoc\\Browser\\Application\\browser.exe'
  : process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const server = await startServer(name === 'coccoc' ? 4194 : 4193);
const browser = await chromium.launch({ executablePath: execPath, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
try {
  const marvel = await runTheme(browser, `http://127.0.0.1:${name === 'coccoc' ? 4194 : 4193}/`, 'marvel');
  const t1 = await runTheme(browser, `http://127.0.0.1:${name === 'coccoc' ? 4194 : 4193}/`, 't1');
  const failed = [...failures(marvel), ...failures(t1)];
  console.log(JSON.stringify({ browser: name, version: browser.version(), marvel, t1, failed }, null, 2));
  if (failed.length) process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
