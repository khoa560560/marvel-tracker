/**
 * Cross-Browser WebRTC Tab Share Suite (Coc Coc Host <-> Chrome & Coc Coc Viewers)
 * Usage: node tests/cross-browser-t1.mjs
 */
import http from 'http';
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const ROOT = path.resolve(process.cwd());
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

// Waits for picture and sound without touching anything. The app itself gives up after 12 seconds.
async function arrives(page) {
  const start = Date.now();
  let r;
  do r = await probe(page); while (!r.ok && Date.now() - start < 12000);
  return { ...r, afterMs: Date.now() - start };
}

async function probe(page) {
  return page.evaluate(async () => {
    const v = document.querySelector('video');
    if (!v || !v.srcObject) { await new Promise(r => setTimeout(r, 200)); return { status: 'FAIL_NO_STREAM', ok: false }; }
    const t1 = v.currentTime;
    await new Promise(r => setTimeout(r, 500));
    const t2 = v.currentTime;
    let aBytes = 0, vBytes = 0, rtcState = 'unknown';
    const pc = (window.__qaPcs || []).filter(p => p && p.connectionState !== 'closed').pop();
    if (pc) {
      rtcState = pc.connectionState;
      const rep = await pc.getStats();
      rep.forEach(s => {
        if (s.type === 'inbound-rtp' && s.kind === 'audio') aBytes += (s.bytesReceived || 0);
        if (s.type === 'inbound-rtp' && s.kind === 'video') vBytes += (s.bytesReceived || 0);
      });
    }
    const ok = v.videoWidth > 0 && t2 > t1 + 0.1 && aBytes > 0 && vBytes > 0 && rtcState === 'connected';
    return { status: ok ? 'FIRST_ATTEMPT_PASS' : (rtcState === 'connecting' ? 'SLOW_CONNECTING' : 'FAIL'), ok, w: v.videoWidth, h: v.videoHeight, vBytes, aBytes, rtcState };
  });
}

// What the host really sends, so a black screen can be blamed on the source, the encoder or the line.
async function sent(page) {
  return page.evaluate(async () => {
    const out = [];
    for (const pc of (window.__qaPcs || []).filter(p => p.connectionState !== 'closed')) {
      const row = { state: pc.connectionState, track: pc.getSenders().filter(s => s.track?.kind === 'video').map(s => ({ state: s.track.readyState, muted: s.track.muted, enabled: s.track.enabled })) };
      (await pc.getStats()).forEach(s => {
        if (s.type === 'media-source' && s.kind === 'video') row.source = { frames: s.frames, fps: s.framesPerSecond, w: s.width };
        if (s.type === 'outbound-rtp' && s.kind === 'video') row.encoder = { encoded: s.framesEncoded, bytes: s.bytesSent, limit: s.qualityLimitationReason, name: s.encoderImplementation };
      });
      out.push(row);
    }
    return out;
  });
}

const server = await startServer(4195);
const BASE = 'http://127.0.0.1:4195/';
const coccoc = await chromium.launch({ executablePath: 'C:\\Program Files\\CocCoc\\Browser\\Application\\browser.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const chrome = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });

const hostCtx = await coccoc.newContext({ viewport: { width: 1366, height: 850 } });
const v1Ctx = await chrome.newContext({ viewport: { width: 1366, height: 850 } });
const v2Ctx = await coccoc.newContext({ viewport: { width: 1366, height: 850 } });
const host = await hostCtx.newPage(), v1 = await v1Ctx.newPage(), v2 = await v2Ctx.newPage();
for (const p of [host, v1, v2]) await p.addInitScript(INSTRUMENT_RTC);
await host.addInitScript(SYNTHETIC_GDM);

try {
  await host.goto(BASE, { waitUntil: 'networkidle', timeout: 30000 });
  await host.getByRole('button', { name: /Rạp 3D/i }).click();
  await host.locator('button', { hasText: /T1 Esports/i }).click();
  await host.locator('input[placeholder*="Fan"]').first().fill('Host_CocCoc');
  await host.locator('button', { hasText: /Tạo phòng/i }).click();
  await host.waitForTimeout(1000);
  const skH = host.locator('button', { hasText: /Bỏ qua/i });
  if (await skH.isVisible().catch(() => false)) await skH.click();

  const roomCode = ((await host.locator('button', { hasText: /Mã:\s*T1-\d+/i }).innerText()).match(/T1-\d+/i) || [''])[0];
  for (const [vp, nm, seat] of [[v1, 'V1_Chrome', 'D05'], [v2, 'V2_CocCoc', 'D07']]) {
    await vp.goto(`${BASE}?room=${roomCode}&theme=t1`, { waitUntil: 'networkidle', timeout: 30000 });
    await vp.locator('input[placeholder*="Fan"]').first().fill(nm);
    const sb = vp.locator(`button[title="Ghế ${seat}"]`);
    if (await sb.count()) await sb.click();
    await vp.locator('button', { hasText: /Vào xem phòng/i }).click();
    await vp.waitForTimeout(1800);
    const sk = vp.locator('button', { hasText: /Bỏ qua/i });
    if (await sk.isVisible().catch(() => false)) await sk.click();
  }

  await host.locator('button', { hasText: /Chiếu từ tab/i }).first().click();
  const [first1, first2] = await Promise.all([v1, v2].map(arrives));
  const firstAttempt = { v1Chrome: first1, v2CocCoc: first2 };

  await host.locator('input[placeholder*="Dán link YouTube"]').fill(VALID_YT);
  await host.locator('button[type="submit"]', { hasText: /^Phát$/ }).click();
  await host.waitForTimeout(2500);
  const switchYt = {
    v1Chrome: await v1.evaluate(() => Boolean(document.querySelector('iframe')?.src.includes('M7lc1UVf-VE'))),
    v2CocCoc: await v2.evaluate(() => Boolean(document.querySelector('iframe')?.src.includes('M7lc1UVf-VE')))
  };

  await host.locator('button', { hasText: /Chiếu từ tab/i }).first().click();
  const [back1, back2] = await Promise.all([v1, v2].map(arrives));
  const switchBack = { v1Chrome: back1, v2CocCoc: back2 };
  const hostSends = await sent(host);

  await host.locator('button', { hasText: /Dừng chiếu/i }).first().click();
  await host.waitForTimeout(1200);
  const stopClean = {
    host: await host.evaluate(() => !document.querySelector('video')),
    v1Chrome: await v1.evaluate(() => !document.querySelector('video')),
    v2CocCoc: await v2.evaluate(() => !document.querySelector('video'))
  };
  const failed = [
    ...Object.entries(firstAttempt).filter(([, r]) => !r.ok).map(([v]) => 'first share to ' + v),
    ...Object.entries(switchYt).filter(([, ok]) => !ok).map(([v]) => 'switch to YouTube on ' + v),
    ...Object.entries(switchBack).filter(([, r]) => !r.ok).map(([v]) => 'switch back to the tab on ' + v),
    ...Object.entries(stopClean).filter(([, ok]) => !ok).map(([v]) => 'stop on ' + v)
  ];
  console.log(JSON.stringify({ coccocVer: coccoc.version(), chromeVer: chrome.version(), roomCode, firstAttempt, switchYt, switchBack, hostSends, stopClean, failed }, null, 2));
  if (failed.length) process.exitCode = 1;
} finally {
  await v2Ctx.close(); await v1Ctx.close(); await hostCtx.close();
  await chrome.close(); await coccoc.close(); server.close();
}
