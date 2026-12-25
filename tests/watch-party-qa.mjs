/**
 * Marvel Tracker — Watch Party & T1 Legacy Arena Reproducible QA Suite
 *
 * Usage:
 *   npm install --no-save playwright-core
 *   node tests/watch-party-qa.mjs chrome
 *   node tests/watch-party-qa.mjs coccoc
 *
 * Strict assertions (no false PASS):
 * - Video playback verifies videoWidth > 0, currentTime progression > 0.5s, and decoded audio bytes > 0 (WebM).
 * - No-remount verifies the exact DOM <video> instance persists across lighting, camera view, and sidebar toggles.
 * - WebRTC verifies real RTCPeerConnection connected state + inbound-rtp videoBytes > 0 & audioBytes > 0.
 *   Note: getDisplayMedia input is synthetic (canvas 20fps + 440Hz oscillator) because headless mode cannot click OS pickers.
 */

import http from 'http';
import fs from 'fs';
import path from 'path';
import assert from 'assert/strict';
import vm from 'vm';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright-core'));
} catch {
  console.error('Missing playwright-core. Run: npm install --no-save playwright-core');
  process.exit(1);
}

const ROOT = path.resolve(process.cwd());
const VALID_WEBM = process.env.QA_WEBM_URL || 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.480p.vp9.webm';
const VALID_YT = 'https://www.youtube.com/watch?v=M7lc1UVf-VE';

function runParserAssertions() {
  const js = fs.readFileSync(path.join(ROOT, 'assets/index-LiveTmdb2.js'), 'utf8');
  const start = js.indexOf('const _STREAM_PRESETS=');
  const end = js.indexOf('function _normCode(');
  assert(start > 0 && end > start, 'Parser block not found in assets/index-LiveTmdb2.js');
  const ctx = { window: { location: { hostname: 'khoa560560.github.io', origin: 'https://khoa560560.github.io' } }, URL, encodeURIComponent };
  vm.createContext(ctx);
  vm.runInContext(js.slice(start, end), ctx);

  assert.equal(ctx._parseAnyMedia('https://youtu.be/M7lc1UVf-VE')?.kind, 'youtube');
  assert.equal(ctx._parseAnyMedia('https://vimeo.com/76979871/abcdef1234')?.url, 'https://player.vimeo.com/video/76979871?autoplay=1&h=abcdef1234');
  assert.equal(ctx._parseAnyMedia('https://clips.twitch.tv/SomeClipSlug')?.url, 'https://clips.twitch.tv/embed?clip=SomeClipSlug&parent=khoa560560.github.io');
  assert.equal(ctx._parseAnyMedia('https://example.com/a.mp4')?.kind, 'video');
  assert.equal(ctx._parseAnyMedia('https://example.com/a.webm')?.kind, 'video');
  assert.equal(ctx._parseAnyMedia('https://example.com/a.m3u8')?.kind, 'hls');
  assert.equal(ctx._parseAnyMedia('not-a-url'), null);
  assert.equal(ctx._validateMediaUrl('https://www.netflix.com/watch/80057281').state, 'auth_required');
  const answer = ctx._sharpStart({ type: 'answer', sdp: 'm=audio 9 X 111\r\na=fmtp:111 a=1\r\nm=video 9 X 96 97\r\na=rtpmap:96 VP8/90000\r\na=rtpmap:97 rtx/90000\r\na=fmtp:97 apt=96\r\n' });
  assert.equal(answer.sdp.match(/x-google/g).length, 1);
  assert(answer.sdp.includes('VP8/90000\r\na=fmtp:96 x-google-start-bitrate=2500\r\n'));
  assert.equal(vm.runInContext('_streamPreset("t1","720p").h', ctx), 720, 'T1 keeps the chosen Live Tab quality');
  console.log('[PASS] Parser & Link Validation assertions');
}

function startStaticServer(port) {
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

const SYNTHETIC_TAB_STREAM = () => {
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
    const osc = ac.createOscillator(); const g = ac.createGain(); g.gain.value = 0.06; osc.frequency.value = 440;
    const dest = ac.createMediaStreamDestination(); osc.connect(g); g.connect(dest); osc.start();
    const at = dest.stream.getAudioTracks()[0];
    const origAStop = at.stop.bind(at);
    at.stop = () => { try { osc.stop(); ac.close(); } catch {} origAStop(); };
    stream.addTrack(at);
    return stream;
  };
};

async function runBrowserSuite(browserChoice) {
  const execPath = browserChoice === 'coccoc'
    ? 'C:\\Program Files\\CocCoc\\Browser\\Application\\browser.exe'
    : process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  assert(fs.existsSync(execPath), `Browser not found at ${execPath}`);

  const server = await startStaticServer(4191);
  const BASE = 'http://127.0.0.1:4191/';
  const browser = await chromium.launch({
    executablePath: execPath,
    headless: true,
    args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio']
  });

  const pageErrors = [];
  const hostCtx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const viewerCtx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const host = await hostCtx.newPage();
  const viewer = await viewerCtx.newPage();
  host.on('pageerror', e => pageErrors.push('H:' + e.message));
  viewer.on('pageerror', e => pageErrors.push('V:' + e.message));
  await host.addInitScript(INSTRUMENT_RTC);
  await host.addInitScript(SYNTHETIC_TAB_STREAM);
  await viewer.addInitScript(INSTRUMENT_RTC);

  try {
    // 1. Open T1 Legacy Arena as Host
    await host.goto(BASE, { waitUntil: 'networkidle', timeout: 30000 });
    await host.getByRole('button', { name: /Rạp 3D/i }).click();
    await host.locator('button', { hasText: /T1 Esports/i }).click();
    await host.locator('input[placeholder*="Fan"]').first().fill('QA_Host');
    await host.locator('button', { hasText: /Tạo phòng/i }).click();
    await host.waitForTimeout(900);
    const sk = host.locator('button', { hasText: /Bỏ qua/i });
    if (await sk.isVisible().catch(() => false)) await sk.click();

    const roomCode = ((await host.locator('button', { hasText: /Mã:\s*T1-\d+/i }).innerText()).match(/T1-\d+/i) || [''])[0];
    assert(roomCode.startsWith('T1-'), 'Room code must start with T1-');

    // 2. Direct WebM playback + Audio bytes + No-Remount across lighting/camera/sidebar
    await host.locator('input[placeholder*="Dán link YouTube"]').fill(VALID_WEBM);
    await host.locator('button[type="submit"]', { hasText: /^Phát$/ }).click();
    await host.waitForTimeout(3500);
    const before = await host.evaluate(() => {
      const v = document.querySelector('video');
      if (!v) return null;
      v.__qaEl = 'ORIGINAL';
      return { w: v.videoWidth, t: v.currentTime, a: v.webkitAudioDecodedByteCount || 0 };
    });
    assert(before && before.w > 0, 'WebM video must render real frames');

    assert.equal(await host.locator('button', { hasText: /^RẠP CHIẾU$/i }).count(), 0, 'Theater tab must be removed in T1');
    assert.equal(await host.locator('button', { hasText: /Phóng to/i }).count(), 1, 'Fullscreen button must be visible in T1');
    await host.locator('button', { hasText: /^KHÁN GIẢ$/i }).click();
    await host.locator('button', { hasText: /^HIỆU ỨNG T1$/i }).click();
    await host.locator('button', { hasText: /^PHÁT PHIM$/i }).click();
    await host.locator('button', { hasText: /Ẩn chat/i }).click();
    await host.locator('button', { hasText: /Hiện chat/i }).click();
    await host.waitForTimeout(1200);

    const after = await host.evaluate(() => {
      const v = document.querySelector('video');
      return v ? { same: v.__qaEl === 'ORIGINAL', paused: v.paused, t: v.currentTime, a: v.webkitAudioDecodedByteCount || 0 } : null;
    });
    assert(after && after.same && !after.paused && after.t > before.t + 0.5 && after.a > before.a, 'Video must keep playing with audio and zero remount');
    console.log('[PASS] Direct WebM Playback + Audio + No-Remount');

    // 3. Viewer joins + WebRTC Tab Share (Video + Audio) + Switch to YouTube + Stop Sharing
    await viewer.goto(`${BASE}?room=${roomCode}&theme=t1`, { waitUntil: 'networkidle', timeout: 30000 });
    await viewer.locator('input[placeholder*="Fan"]').first().fill('QA_Viewer');
    await viewer.locator('button', { hasText: /Vào xem phòng/i }).click();
    await viewer.waitForTimeout(1800);
    const skV = viewer.locator('button', { hasText: /Bỏ qua/i });
    if (await skV.isVisible().catch(() => false)) await skV.click();

    await host.locator('button', { hasText: /Chiếu từ tab/i }).first().click();
    await host.waitForTimeout(4500);
    const rtc = await viewer.evaluate(async () => {
      const v = document.querySelector('video');
      if (!v || !v.srcObject) return { ok: false };
      const t1 = v.currentTime;
      await new Promise(r => setTimeout(r, 1200));
      let aBytes = 0, vBytes = 0, st = 'unknown';
      const pc = (window.__qaPcs || []).filter(p => p && p.connectionState !== 'closed').pop();
      if (pc) {
        st = pc.connectionState;
        const rep = await pc.getStats();
        rep.forEach(s => {
          if (s.type === 'inbound-rtp' && s.kind === 'audio') aBytes += (s.bytesReceived || 0);
          if (s.type === 'inbound-rtp' && s.kind === 'video') vBytes += (s.bytesReceived || 0);
        });
      }
      return { ok: v.videoWidth > 0 && v.currentTime > t1 + 0.1 && aBytes > 0 && vBytes > 0 && st === 'connected', vBytes, aBytes, st };
    });
    assert(rtc.ok, `WebRTC Viewer must receive real video & audio bytes (got ${JSON.stringify(rtc)})`);
    console.log('[PASS] WebRTC Tab Share (Video + Audio bytes verified):', rtc);

    // Switch to YouTube
    await host.locator('button', { hasText: /^PHÁT PHIM$/i }).click();
    await host.locator('input[placeholder*="Dán link YouTube"]').fill(VALID_YT);
    await host.locator('button[type="submit"]', { hasText: /^Phát$/ }).click();
    await host.waitForTimeout(2500);
    assert(await viewer.evaluate(() => Boolean(document.querySelector('iframe')?.src.includes('M7lc1UVf-VE'))), 'Viewer must receive YouTube switch');

    // Stop media cleanly
    await host.locator('button', { hasText: /Dừng phát/i }).first().click();
    await host.waitForTimeout(800);
    assert(await viewer.evaluate(() => !document.querySelector('iframe')), 'Viewer must stop cleanly');
    console.log('[PASS] Switch Tab -> YouTube -> Stop');

    // 4. Marvel Regression (must leave T1 room to lobby, then enter solo Marvel — no in-room theme switch)
    assert.equal(await host.locator('button img[alt="Marvel"]').count(), 0, 'In-room Marvel theme switcher must be removed');
    await host.locator('button', { hasText: /Rời phòng/i }).first().click();
    await host.waitForTimeout(400);
    await host.locator('button', { hasText: 'Marvel' }).first().click();
    await host.locator('.mh-film').click();
    await host.waitForTimeout(800);
    await host.locator('.mh-hall[data-state="ready"] canvas').waitFor();
    assert.equal(await host.locator('.t1-vip-seat, .mv-seat-leather, .stage-curtain-l, .stage-curtain-r').count(), 0);
    assert.equal(await host.locator('.mh-tab, .mh-panel').count(), 0);
    await host.locator('.mh-dock button', { hasText: 'Ngồi' }).click();
    await host.locator('.mh-solo:not([data-seat=""])').waitFor();
    await host.locator('.mh-film').click();
    await host.locator('.mh-dock button',{hasText:'Phóng to'}).click();
    await host.locator('.mh-hall[data-focus="true"]').waitFor();
    await host.locator('.mh-film').click();
    await host.locator('.mh-dock button',{hasText:'Thu nhỏ'}).click();
    await host.locator('.mh-hall[data-focus="false"] canvas').waitFor();
    assert.equal(pageErrors.length, 0, `Unexpected page errors: ${pageErrors.join('; ')}`);
    console.log(`[PASS] Marvel Regression & 0 Page Errors (${browserChoice} ${browser.version()})`);
  } finally {
    await viewerCtx.close();
    await hostCtx.close();
    await browser.close();
    server.close();
  }
}

runParserAssertions();
await runBrowserSuite(process.argv[2] || 'chrome');
