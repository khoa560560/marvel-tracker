/**
 * Marvel Tracker — Complete Room Isolation QA Suite (Marvel Cinema & T1 Legacy Arena)
 *
 * Tests 6 independent browser contexts simultaneously (3 Marvel + 3 T1) on real Supabase Realtime
 * using identical digits (MCU-XXXXXX vs T1-XXXXXX) plus real WebM playback, wrong-room blocking,
 * conflicting invite URLs, leave-and-switch-cinema cleanup, offline/reconnect, mobile viewport,
 * and regression checks. Forged packets have their own suite: marvel-room-guard.mjs.
 *
 * Usage:
 *   NODE_PATH=<path-to-playwright-core-node_modules> node tests/room-isolation-qa.mjs [chrome|coccoc]
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const ROOT = path.resolve(process.cwd());
const BROWSER_ARG = (process.argv[2] || 'chrome').toLowerCase();

const BROWSER_PATHS = {
  chrome: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  coccoc: 'C:\\Program Files\\CocCoc\\Browser\\Application\\browser.exe',
};

// Films served by this test itself, by path. A film site that is slow or refuses downloads must not fail the test.
const films = new Map();

// Ten minutes, so no film ends during the test. A lossy WebP picture is one VP8 key frame, shown here once a second.
async function makeFilm(page, w, h) {
  const webp = Buffer.from(await page.evaluate(([w, h]) => {
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
    canvas.getContext('2d').fillRect(0, 0, w, h);
    return canvas.toDataURL('image/webp').split(',')[1];
  }, [w, h]), 'base64');
  const at = webp.indexOf('VP8 ');
  assert(at > 0, 'The browser did not make a lossy WebP picture');
  const frame = webp.subarray(at + 8, at + 8 + webp.readUInt32LE(at + 4));
  const num = (n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return b; };
  const el = (id, ...body) => {
    const data = Buffer.concat(body), size = Buffer.alloc(8);
    size.writeBigUInt64BE((1n << 56n) | BigInt(data.length));
    return Buffer.concat([Buffer.from(id, 'hex'), size, data]);
  };
  const duration = Buffer.alloc(4);
  duration.writeFloatBE(600_000);
  return Buffer.concat([
    el('1a45dfa3', el('4282', Buffer.from('webm')), el('4287', num(2)), el('4285', num(2))),
    el('18538067',
      el('1549a966', el('2ad7b1', num(1_000_000)), el('4489', duration)),
      el('1654ae6b', el('ae', el('d7', num(1)), el('73c5', num(1)), el('83', num(1)), el('86', Buffer.from('V_VP8')),
        el('e0', el('b0', num(w)), el('ba', num(h))))),
      ...Array.from({ length: 600 }, (_, s) => el('1f43b675', el('e7', num(s * 1000)), el('a3', Buffer.from([0x81, 0, 0, 0x80]), frame)))),
  ]);
}

const results = [];
function record(name, status, detail = '') {
  results.push({ name, status, detail });
  console.log(`[${status}] ${name}${detail ? ' — ' + detail : ''}`);
}

function startStaticServer() {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.ico': 'image/x-icon',
    '.webmanifest': 'application/manifest+json',
  };
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const u = decodeURIComponent((req.url || '/').split('?')[0]);
      const film = films.get(u);
      if (film) {
        const from = Number(/bytes=(\d+)/.exec(req.headers.range || '')?.[1] || 0);
        res.writeHead(206, { 'Content-Type': 'video/webm', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${film.length - 1}/${film.length}` });
        res.end(film.subarray(from));
        return;
      }
      let p = path.join(ROOT, u === '/' ? 'index.html' : u);
      if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) {
        p = path.join(ROOT, 'index.html');
      }
      const ext = path.extname(p).toLowerCase();
      res.writeHead(200, {
        'Content-Type': mime[ext] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      fs.createReadStream(p).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function runStaticAndUnitChecks() {
  const js = fs.readFileSync(path.join(ROOT, 'assets/index-LiveTmdb2.js'), 'utf8');
  assert.equal((js.match(/wp-theme/g) || []).length, 0, 'wp-theme still exists in bundle');
  assert.equal((js.match(/handleSwitchTheme/g) || []).length, 0, 'handleSwitchTheme still exists in bundle');

  const start = js.indexOf('function _getRoomTheme(');
  const end = js.indexOf('function _WatchPartyModal(');
  assert(start > 0 && end > start, 'Room helper functions not found');
  const ctx = {
    _WP_THEMES: { marvel: { id: 'marvel' }, t1: { id: 't1' } },
  };
  vm.createContext(ctx);
  vm.runInContext(js.slice(start, end), ctx);

  assert.equal(ctx._getRoomTheme('MCU-1083'), 'marvel');
  assert.equal(ctx._getRoomTheme('T1-1083'), 't1');
  assert.equal(ctx._getRoomTheme('1083'), null);
  assert.equal(ctx._getRoomTheme('ABC-999'), null);

  assert.equal(ctx._normCode('1083', 'marvel'), 'MCU-1083');
  assert.equal(ctx._normCode('1083', 't1'), 'T1-1083');
  assert.equal(ctx._normCode('T1-1083', 'marvel'), 'T1-1083');
  assert.equal(ctx._normCode('MCU-1083', 't1'), 'MCU-1083');

  assert.deepEqual(JSON.parse(JSON.stringify(ctx._resolveInviteParams('T1-1083', 'marvel'))), { room: 'T1-1083', theme: 't1' });
  assert.deepEqual(JSON.parse(JSON.stringify(ctx._resolveInviteParams('MCU-1083', 't1'))), { room: 'MCU-1083', theme: 'marvel' });
  assert.deepEqual(JSON.parse(JSON.stringify(ctx._resolveInviteParams('1083', 't1'))), { room: 'T1-1083', theme: 't1' });
  assert.deepEqual(JSON.parse(JSON.stringify(ctx._resolveInviteParams('T1-1083', ''))), { room: 'T1-1083', theme: 't1' });
  assert.deepEqual(JSON.parse(JSON.stringify(ctx._resolveInviteParams('MCU-1083', ''))), { room: 'MCU-1083', theme: 'marvel' });

  record('Unit: Room ID & Invite Resolver + No wp-theme', 'PASS', 'All 13 assertions passed');
}

// Only T1 still has a lobby. The Marvel cinema opens at once and friends come in through a link.
async function pickT1(page) {
  const wpBtn = page.locator('button[title*="Rạp chiếu 3D"]').first();
  await wpBtn.waitFor({ timeout: 15000 });
  await wpBtn.click();
  await page.locator('.mh-choose').getByRole('button', { name: 'T1 Esports', exact: true }).click();
}

async function openT1Lobby(page, baseUrl, query = '') {
  await page.goto(baseUrl + query, { waitUntil: 'domcontentloaded' });
  if (!query.includes('room=')) await pickT1(page);
  await page.locator('text=Một chỗ ngồi đang chờ bạn.').waitFor({ timeout: 15000 });
}

async function openMarvel(page, baseUrl, query = '/?cinema=marvel') {
  await page.goto(baseUrl + query, { waitUntil: 'domcontentloaded' });
  await page.locator('.mh-hall[data-state=ready]').waitFor({ timeout: 25000 });
}

// The Marvel controls close by themselves when a film starts.
async function dock(page) {
  if (!(await page.locator('.mh-dock').count())) await page.locator('.mh-film').click();
  return page.locator('.mh-dock');
}

async function press(page, name) {
  await (await dock(page)).getByRole('button', { name, exact: true }).click();
}

async function marvelReads(page, text) {
  await (await dock(page)).getByText(text).waitFor({ timeout: 15000 });
}

async function playMarvel(page, url) {
  await (await dock(page)).getByLabel('Link phim').fill(url);
  await press(page, 'Phát');
}

async function joinOrCreateRoom(page, { nick, roomCode, seat }) {
  const nickInput = page.locator('div[role="dialog"] input[placeholder*="Fan "]').first();
  await nickInput.fill(nick);
  const codeInput = page.locator('div[role="dialog"] input[placeholder*="VD:"]').first();
  await codeInput.fill(roomCode || '');
  if (seat) {
    const seatBtn = page.locator(`div[role="dialog"] button[title="Ghế ${seat}"]`).first();
    if (await seatBtn.count()) {
      const disabled = await seatBtn.isDisabled();
      if (!disabled) await seatBtn.click();
    }
  }
  const cta = page.locator('div[role="dialog"] button', { hasText: /Vào xem phòng|Tạo phòng/ }).first();
  await cta.click();
}

async function waitForRoomTitle(page, expectedTitle) {
  await page.locator('div[role="dialog"] h2', { hasText: expectedTitle }).first().waitFor({ timeout: 15000 });
}

async function sendChat(page, text) {
  const inp = page.locator('input[placeholder="Nhắn cho cả rạp..."]').first();
  await inp.waitFor({ timeout: 10000 });
  await inp.fill(text);
  await inp.press('Enter');
}

async function playLinkAsHost(page, url) {
  const inp = page.locator('input[placeholder*="Dán link"]').first();
  await inp.waitFor({ timeout: 10000 });
  await inp.fill(url);
  await inp.press('Enter');
}

async function waitForVideoProgress(page, minDelta = 0.6, timeoutMs = 20000) {
  const start = Date.now();
  let t0 = null;
  while (Date.now() - start < timeoutMs) {
    const info = await page.evaluate(() => {
      const vids = [...document.querySelectorAll('div[role="dialog"] video')];
      for (const v of vids) {
        if (v.videoWidth > 0 && !v.paused && v.readyState >= 2) {
          return { w: v.videoWidth, h: v.videoHeight, t: v.currentTime, paused: v.paused, src: v.currentSrc };
        }
      }
      return null;
    });
    if (info) {
      if (t0 === null) t0 = info.t;
      if (info.t - t0 >= minDelta) return { ...info, progressed: Number((info.t - t0).toFixed(2)) };
    }
    await page.waitForTimeout(300);
  }
  return null;
}

async function getVideoState(page) {
  return page.evaluate(() => {
    const v = document.querySelector('div[role="dialog"] video');
    if (!v) return null;
    return { w: v.videoWidth, h: v.videoHeight, t: Number((v.currentTime || 0).toFixed(2)), paused: v.paused, src: v.currentSrc };
  });
}

async function main() {
  runStaticAndUnitChecks();

  const exePath = (BROWSER_ARG==='chrome' && process.env.CHROME_PATH) || BROWSER_PATHS[BROWSER_ARG];
  if (!exePath || !fs.existsSync(exePath)) {
    throw new Error(`Browser binary not found for ${BROWSER_ARG}: ${exePath}`);
  }

  const { server, url: baseUrl } = await startStaticServer();
  const browser = await chromium.launch({
    executablePath: exePath,
    headless: true,
    args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'],
  });

  const consoleErrors = [];
  const contexts = [];
  const newCtx = async (label, viewport = { width: 1366, height: 820 }, nick = '') => {
    const ctx = await browser.newContext({ viewport });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => consoleErrors.push(`[${label}:pageerror] ${e.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error') {
        const txt = m.text();
        if (!txt.includes('favicon') && !txt.includes('tmdb') && !txt.includes('ERR_INTERNET_DISCONNECTED')) {
          consoleErrors.push(`[${label}:console.error] ${txt}`);
        }
      }
    });
    // Skip intro overlay via sessionStorage so tests don't wait on cinematic splash
    await page.addInitScript((nick) => {
      try {
        sessionStorage.setItem('t1_intro_seen_v1', '1');
        if (nick) localStorage.setItem('wp_nick_v1', nick);
      } catch {}
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { window.copied = t; } } });
    }, nick);
    contexts.push(ctx);
    return { ctx, page };
  };

  const num = String(Math.floor(2000 + Math.random() * 7000));
  const MCU_ROOM = `MCU-${num}`;
  const T1_ROOM = `T1-${num}`;
  console.log(`\nRunning 6-context isolation suite on [${BROWSER_ARG.toUpperCase()}]\n`);

  try {
    const hall = { width: 1366, height: 850 }; // seat D05 is drawn at 570, 600 in this window
    const mvHost = await newCtx('mvHost', hall, 'HostMarvel');
    const mvViewer = await newCtx('mvViewer', hall, 'ViewerMarvel');
    const mvLate = await newCtx('mvLate', hall, 'LateMarvel');
    const t1Host = await newCtx('t1Host');
    const t1Viewer = await newCtx('t1Viewer');
    const t1Late = await newCtx('t1Late');
    films.set('/film-1.webm', await makeFilm(mvHost.page, 854, 480)).set('/film-2.webm', await makeFilm(mvHost.page, 426, 240));
    const [VIDEO_1, VIDEO_2] = [...films.keys()].map((file) => baseUrl + file);

    // === TEST 1: Wrong-room blocking ===
    // The only text field of the Marvel cinema takes a film link, never a room code.
    await openMarvel(mvHost.page, baseUrl);
    await playMarvel(mvHost.page, T1_ROOM);
    const mvAlert = await (await dock(mvHost.page)).locator('[role=alert]').textContent();
    assert(mvAlert, 'A T1 code typed into the Marvel cinema must be refused with a message');
    assert.equal(await mvHost.page.locator('.mh-solo').getAttribute('data-shared'), 'false', 'A T1 code opened a room from the Marvel cinema');
    assert.equal(await mvHost.page.locator('.mh-dock input[type=text]').count(), 1, 'Marvel must not ask for a room code');

    await openT1Lobby(t1Host.page, baseUrl);
    await t1Host.page.locator('div[role="dialog"] input[placeholder*="VD:"]').first().fill(MCU_ROOM);
    const t1Alert = await t1Host.page.locator('div[role="alert"]').first().textContent();
    assert(t1Alert && t1Alert.includes('Marvel Cinema'), `Expected Marvel mismatch alert in T1 lobby, got: ${t1Alert}`);
    await t1Host.page.locator('div[role="dialog"] button', { hasText: /Vào xem phòng/ }).first().click();
    await t1Host.page.waitForTimeout(400);
    assert(await t1Host.page.locator('text=Một chỗ ngồi đang chờ bạn.').isVisible(), 'T1 lobby must block joining MCU room');
    record('Wrong-room code blocking (Marvel↔T1)', 'PASS', 'Vietnamese guidance shown, join blocked');

    // === TEST 2: Conflicting invite URLs ===
    // A Marvel code always leads to the Marvel door, which stays shut without the host's proof in the link.
    await mvViewer.page.goto(`${baseUrl}/?room=${MCU_ROOM}&theme=t1`, { waitUntil: 'domcontentloaded' });
    await mvViewer.page.getByText('Không vào được rạp').waitFor({ timeout: 15000 });
    await mvViewer.page.getByText(/xin chủ rạp gửi link mời mới/).waitFor();
    assert.equal(await mvViewer.page.locator('text=Một chỗ ngồi đang chờ bạn.').count(), 0, 'A Marvel code must never open the T1 lobby');

    await openT1Lobby(t1Viewer.page, baseUrl, `/?room=${T1_ROOM}&theme=marvel&host=${'A'.repeat(22)}`);
    const t1InvBtn = await t1Viewer.page.locator('div[role="dialog"] button', { hasText: /Vào xem phòng/ }).first().textContent();
    assert(t1InvBtn.includes(T1_ROOM), `Expected ${T1_ROOM} in CTA, got ${t1InvBtn}`);
    assert.equal(await t1Viewer.page.locator('div[role="alert"]').count(), 0, 'Conflicting URL theme=marvel must resolve to T1 cleanly');
    record('Invite URL conflict resolution (room overrides theme)', 'PASS', `${MCU_ROOM}&theme=t1→Marvel, ${T1_ROOM}&theme=marvel→T1`);

    // === TEST 3: Create & Join 2 rooms with identical numeric suffix ===
    // The Marvel host invites first, then the T1 host gets a room with exactly the same digits.
    await press(mvHost.page, 'Mời bạn / Xem chung');
    await mvHost.page.waitForFunction(() => window.copied);
    const invite = new URL(await mvHost.page.evaluate(() => window.copied));
    const LIVE_MCU = invite.searchParams.get('room');
    const SHARED_DIGITS = LIVE_MCU.match(/^MCU-(\d{6})$/)[1];
    const LIVE_T1 = `T1-${SHARED_DIGITS}`;
    await marvelReads(mvHost.page, '1 người trong rạp · Bạn là chủ rạp');

    // Make T1 Host generate the EXACT same digits as LIVE_MCU without affecting peerIdRef
    const targetRand = (Number(SHARED_DIGITS) - 1000 + 0.5) / 9000;
    await t1Host.page.locator('div[role="dialog"] input[placeholder*="VD:"]').first().fill('');
    await t1Host.page.evaluate((r) => {
      window.__origRand = Math.random;
      Math.random = () => r;
    }, targetRand);
    await t1Host.page.locator('div[role="dialog"] button[title="Tạo mã phòng ngẫu nhiên mới"]').first().click();
    await t1Host.page.evaluate(() => {
      if (window.__origRand) Math.random = window.__origRand;
    });
    const t1GenText = await t1Host.page.locator('div[role="dialog"] button', { hasText: /Tạo phòng T1-/ }).first().textContent();
    const t1GenMatch = t1GenText.match(/T1-(\d+)/);
    const ACTUAL_T1 = t1GenMatch ? `T1-${t1GenMatch[1]}` : LIVE_T1;
    assert.equal(ACTUAL_T1, LIVE_T1, `Expected exact shared digits ${LIVE_T1}, got ${ACTUAL_T1}`);
    console.log(`Paired identical-digit rooms: ${LIVE_MCU} & ${ACTUAL_T1}`);
    await joinOrCreateRoom(t1Host.page, { nick: 'HostT1', roomCode: '', seat: 'D05' });
    await waitForRoomTitle(t1Host.page, 'T1 LEGACY ARENA');

    // Verify NO in-room theme switcher exists in either room
    const mvTopBtns = await mvHost.page.locator('div[role="dialog"] img[alt="T1"]').count();
    const t1TopBtns = await t1Host.page.locator('div[role="dialog"] img[alt="Marvel"]').count();
    assert.equal(mvTopBtns, 0, 'Marvel room must not contain T1 theme switch button');
    assert.equal(t1TopBtns, 0, 'T1 room must not contain Marvel theme switch button');
    record('No in-room theme switcher UI', 'PASS', `Marvel room T1 logos=0, T1 room Marvel logos=0`);

    // Join Viewers to LIVE_MCU and ACTUAL_T1
    await openMarvel(mvViewer.page, baseUrl, `/${invite.search.replace('theme=marvel', 'theme=t1')}`);

    await openT1Lobby(t1Viewer.page, baseUrl, `/?room=${ACTUAL_T1}&theme=marvel`);
    await joinOrCreateRoom(t1Viewer.page, { nick: 'ViewerT1', roomCode: ACTUAL_T1, seat: 'D07' });
    await waitForRoomTitle(t1Viewer.page, 'T1 LEGACY ARENA');

    // === TEST 4: Presence, Seat Lock, Chat, Reaction, Oxygen, Countdown Isolation ===
    await marvelReads(mvHost.page, '2 người trong rạp · Bạn là chủ rạp');
    await marvelReads(mvViewer.page, '2 người trong rạp');
    await marvelReads(mvViewer.page, /Chủ rạp điều khiển phim/);
    for (const label of ['Phát', 'Live Tab / Màn hình', 'Dừng phát']) {
      assert.equal(await mvViewer.page.locator('.mh-dock').getByRole('button', { name: label, exact: true }).count(), 0, `Marvel guest must not see "${label}"`);
    }
    await t1Host.page.locator('div[role="dialog"] p', { hasText: new RegExp(`${ACTUAL_T1}.* 2 khán giả`) }).first().waitFor({ timeout: 15000 });

    for(const page of [mvHost.page,mvViewer.page]){
      assert.equal(await page.locator('input[placeholder="Nhắn cho cả rạp..."]').count(),0,'Marvel chat removed');
    }
    await sendChat(t1Host.page, 'ISOLATION_MSG_T1_ONLY');
    await t1Viewer.page.locator('text=ISOLATION_MSG_T1_ONLY').first().waitFor({ timeout: 8000 });

    const mvHasT1Msg = await mvViewer.page.locator('text=ISOLATION_MSG_T1_ONLY').count();
    const t1HasMvMsg = await t1Viewer.page.locator('text=HostMarvel').count();
    assert.equal(mvHasT1Msg, 0, 'Marvel viewer received T1 chat message!');
    assert.equal(await mvViewer.page.locator('text=HostT1').count(), 0, 'T1 host leaked into Marvel!');
    await marvelReads(mvViewer.page, '2 người trong rạp');
    assert.equal(t1HasMvMsg, 0, 'Marvel host leaked into T1!');

    // T1 Oxygen button -> T1 viewer sees oxygen chat, Marvel does NOT
    const oxyBtn = t1Host.page.locator('button', { hasText: /Oxy|Thở oxy|OXY/i }).first();
    if (await oxyBtn.count()) {
      await oxyBtn.click();
      await t1Viewer.page.locator('text=OXY').first().waitFor({ timeout: 6000 });
      assert.equal(await mvViewer.page.locator('text=móc bình OXY').count(), 0, 'Marvel received T1 oxygen event!');
    }

    // Seat lock isolation: both hosts sit on D05 independently without conflict
    const seatOf = (page) => page.locator('.mh-solo').getAttribute('data-seat');
    const clickD05 = async (page) => {
      await press(page, 'Về lối giữa');
      await page.waitForTimeout(300);
      await page.mouse.click(570, 600);
      await page.waitForTimeout(1500);
      return seatOf(page);
    };
    assert.equal(await clickD05(mvHost.page), 'D05', 'D05 must be free in Marvel although the T1 host sits on the same number');
    assert.equal(await clickD05(mvViewer.page), '', 'A Marvel guest took the seat of the host');
    await mvViewer.page.keyboard.press('f');
    await mvViewer.page.waitForTimeout(1500);
    assert.notEqual(await seatOf(mvViewer.page), '', 'A Marvel guest must find another seat');
    assert.equal(await seatOf(mvHost.page), 'D05', 'The guest pushed the Marvel host off the seat');
    const t1SeatTitle = await t1Viewer.page.locator('div[role="dialog"] button[title*="D05"]').first().getAttribute('title');
    assert(t1SeatTitle && t1SeatTitle.includes('HostT1'), `T1 D05 should belong to HostT1, got: ${t1SeatTitle}`);

    record('Presence, Chat, Seat Lock & T1 Oxygen Isolation', 'PASS', `${LIVE_MCU} vs ${ACTUAL_T1}: 0 cross-room leaks`);

    // === TEST 5: Simultaneous Real Video Playback (2 different sources) + Pause/Seek/Stop Isolation ===
    await playMarvel(mvHost.page, VIDEO_1);
    await playLinkAsHost(t1Host.page, VIDEO_2);

    const [mvHostProg, mvViewProg, t1HostProg, t1ViewProg] = await Promise.all([
      waitForVideoProgress(mvHost.page, 0.5, 25000),
      waitForVideoProgress(mvViewer.page, 0.5, 25000),
      waitForVideoProgress(t1Host.page, 0.5, 25000),
      waitForVideoProgress(t1Viewer.page, 0.5, 25000),
    ]);
    assert(mvHostProg && mvViewProg, `Marvel video failed to progress: host=${JSON.stringify(mvHostProg)} viewer=${JSON.stringify(mvViewProg)}`);
    assert(t1HostProg && t1ViewProg, `T1 video failed to progress: host=${JSON.stringify(t1HostProg)} viewer=${JSON.stringify(t1ViewProg)}`);
    assert.deepEqual([mvHostProg.src, mvViewProg.src, t1HostProg.src, t1ViewProg.src], [VIDEO_1, VIDEO_1, VIDEO_2, VIDEO_2], 'A film crossed over to the other room');
    record('Simultaneous Real Video Playback (2 distinct sources)', 'PASS', `Marvel ${mvViewProg.w}x${mvViewProg.h} (+${mvViewProg.progressed}s) | T1 ${t1ViewProg.w}x${t1ViewProg.h} (+${t1ViewProg.progressed}s)`);

    // Pause Marvel -> Marvel Viewer pauses, T1 Viewer KEEPS PLAYING!
    await press(mvHost.page, 'Tạm dừng');
    await mvViewer.page.waitForFunction(() => document.querySelector('div[role="dialog"] video')?.paused, null, { timeout: 15000 });
    await mvHost.page.waitForTimeout(1200);
    const mvViewerPaused = await getVideoState(mvViewer.page);
    const t1ViewerStillPlaying = await waitForVideoProgress(t1Viewer.page, 0.4, 8000);
    assert(mvViewerPaused && mvViewerPaused.paused === true, `Marvel viewer should be paused: ${JSON.stringify(mvViewerPaused)}`);
    assert(t1ViewerStillPlaying && t1ViewerStillPlaying.paused === false, `T1 viewer was affected by Marvel pause!`);

    // Seek T1 (+10s) -> Marvel stays paused, T1 seeks
    const t1BeforeSeek = await getVideoState(t1Viewer.page);
    const seekAt = Date.now();
    await t1Host.page.locator('button', { hasText: /\+10s/ }).first().click();
    // The time that passes while waiting does not count as a jump. A T1 viewer may be up to 2.5 s away from the host.
    await t1Viewer.page.waitForFunction(([t, at]) => document.querySelector('div[role="dialog"] video').currentTime - (Date.now() - at) / 1000 > t + 5, [t1BeforeSeek.t, seekAt], { timeout: 15000 });
    await t1Host.page.waitForTimeout(1000);
    const t1AfterSeek = await getVideoState(t1Viewer.page);
    const mvAfterT1Seek = await getVideoState(mvViewer.page);
    assert(mvAfterT1Seek && mvAfterT1Seek.paused === true && mvAfterT1Seek.t === mvViewerPaused.t, 'Marvel state changed after T1 seek!');

    // Resume Marvel, then Stop T1 -> Marvel keeps playing, T1 stops
    await press(mvHost.page, 'Phát tiếp');
    await mvHost.page.waitForTimeout(800);
    await t1Host.page.locator('button', { hasText: /Dừng/ }).first().click();
    await t1Viewer.page.waitForFunction(() => !document.querySelector('div[role="dialog"] video'), null, { timeout: 15000 });
    const mvAfterT1Stop = await waitForVideoProgress(mvViewer.page, 0.4, 8000);
    assert(mvAfterT1Stop && !mvAfterT1Stop.paused, 'Marvel viewer stopped when T1 stopped!');
    record('Pause / Seek / Stop Isolation', 'PASS', `Marvel pause didn't stop T1; T1 stop didn't stop Marvel (t1Seek ${t1BeforeSeek?.t}s→${t1AfterSeek?.t}s)`);

    // === TEST 6: Late Joiners in both rooms ===
    await playLinkAsHost(t1Host.page, VIDEO_2);
    await waitForVideoProgress(t1Host.page, 0.4, 15000);

    await openMarvel(mvLate.page, baseUrl, `/${invite.search.replace('&theme=marvel', '')}`);

    await openT1Lobby(t1Late.page, baseUrl, `/?room=${ACTUAL_T1}`);
    await joinOrCreateRoom(t1Late.page, { nick: 'LateT1', roomCode: ACTUAL_T1, seat: 'C05' });
    await waitForRoomTitle(t1Late.page, 'T1 LEGACY ARENA');

    const [mvLateProg, t1LateProg] = await Promise.all([
      waitForVideoProgress(mvLate.page, 0.4, 20000),
      waitForVideoProgress(t1Late.page, 0.4, 20000),
    ]);
    const seen = async (...actors) => JSON.stringify(await Promise.all(actors.map(a => getVideoState(a.page))));
    assert(mvLateProg, 'Marvel Late Joiner did not receive playing video (host, late): ' + await seen(mvHost, mvLate));
    assert(t1LateProg, 'T1 Late Joiner did not receive playing video (host, late): ' + await seen(t1Host, t1Late));
    assert.deepEqual([mvLateProg.src, t1LateProg.src], [VIDEO_1, VIDEO_2], 'A late joiner got the film of the other room');
    // Both films at the same clock time. Whoever has just come in may still be catching up.
    const began = (actor) => actor.page.evaluate(() => Date.now() / 1000 - document.querySelector('div[role="dialog"] video').currentTime);
    let gap;
    for (let i = 0; i < 20 && !(gap < 1.5); i++) {
      if (i) await mvLate.page.waitForTimeout(500);
      const [host, late] = await Promise.all([mvHost, mvLate].map(began));
      gap = Math.abs(host - late);
    }
    assert(gap < 1.5, `Marvel Late Joiner is not in step: ${gap}s apart`);
    await marvelReads(mvHost.page, '3 người trong rạp · Bạn là chủ rạp');
    assert.equal(await mvLate.page.locator('input[placeholder="Nhắn cho cả rạp..."]').count(),0);
    await t1Late.page.locator('text=ISOLATION_MSG_T1_ONLY').first().waitFor({ timeout: 8000 });
    assert.equal(await mvLate.page.locator('text=ISOLATION_MSG_T1_ONLY').count(), 0, 'Marvel Late Joiner leaked T1 chat');
    assert.equal(await t1Late.page.locator('text=HostMarvel').count(), 0, 'T1 Late Joiner leaked Marvel membership');
    record('Late Joiner Sync & Isolation (6 contexts active)', 'PASS', 'Both late joiners synced video, only T1 displayed chat');

    // === TEST 7: Leave Marvel -> Join T1 clean state transition ===
    await press(mvLate.page, 'Rời rạp');
    await pickT1(mvLate.page);
    await joinOrCreateRoom(mvLate.page, { nick: 'LateMarvelNowT1', roomCode: ACTUAL_T1, seat: 'C06' });
    await waitForRoomTitle(mvLate.page, 'T1 LEGACY ARENA');
    await t1Late.page.waitForTimeout(1500);
    assert.equal(await mvLate.page.locator('.mh-hall,.mh-solo').count(), 0, 'Old Marvel UI leaked into T1 after room switch!');
    await marvelReads(mvHost.page, '2 người trong rạp · Bạn là chủ rạp');
    await mvLate.page.locator('text=ISOLATION_MSG_T1_ONLY').first().waitFor({ timeout: 8000 });
    record('Leave Marvel → Join T1 Clean Cleanup', 'PASS', 'No stale Marvel messages or listeners remained');

    // === TEST 8: Offline -> Online Reconnect on Marvel Viewer (T1 unaffected) ===
    // Re-start VIDEO_1 on T1 so T1 has a long-running stream during offline/reconnect window
    await playLinkAsHost(t1Host.page, VIDEO_1);
    await waitForVideoProgress(t1Viewer.page, 0.3, 15000);
    await mvViewer.ctx.setOffline(true);
    await mvViewer.page.waitForTimeout(1200);
    await mvViewer.ctx.setOffline(false);
    await mvViewer.page.waitForTimeout(1500);
    const t1StillHealthy = await waitForVideoProgress(t1Viewer.page, 0.3, 8000);
    assert(t1StillHealthy, 'T1 playback disrupted when Marvel viewer went offline!');
    // Back online, the guest follows the host again.
    await press(mvHost.page, 'Tạm dừng');
    await mvViewer.page.waitForFunction(() => document.querySelector('.mh-player video')?.paused, null, { timeout: 30000 });
    record('Offline / Reconnect Isolation', 'PASS', 'T1 stayed unaffected during Marvel viewer network drop, and the viewer obeys the Marvel host again');

    // === TEST 9: Regression — Main UI + Mobile Viewport + J.A.R.V.I.S. Overlap Check ===
    // Verify J.A.R.V.I.S. button does not overlap T1 Oxygen button inside T1 room
    const overlapCheck = await t1Host.page.evaluate(() => {
      const oxy = [...document.querySelectorAll('div[role="dialog"] button')].find((b) => /Oxy|Thở oxy/i.test(b.textContent || ''));
      const jarvis = document.querySelector('button[aria-label*="J.A.R.V.I.S"], button[title*="J.A.R.V.I.S"]');
      if (!oxy || !jarvis) return { checked: false, oxy: !!oxy, jarvis: !!jarvis };
      const a = oxy.getBoundingClientRect();
      const b = jarvis.getBoundingClientRect();
      const overlap = !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
      return { checked: true, overlap };
    });
    if (overlapCheck.checked) {
      assert.equal(overlapCheck.overlap, false, 'J.A.R.V.I.S. button overlaps T1 Oxygen button!');
    }

    const mob = await newCtx('mobile', { width: 390, height: 844 });
    await mob.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await mob.page.locator('input[placeholder^="Tìm kiếm tên phim"]').waitFor({ timeout: 15000 });
    const jarvisBtn = mob.page.locator('button[aria-label*="J.A.R.V.I.S"], button[title*="J.A.R.V.I.S"]').first();
    const jarvisVisible = (await jarvisBtn.count()) > 0;
    record('Main UI, J.A.R.V.I.S. Non-Overlap & Mobile Viewport (390×844)', 'PASS', `Search & library rendered, J.A.R.V.I.S. present=${jarvisVisible}, oxyOverlap=${overlapCheck.checked ? overlapCheck.overlap : 'n/a'}`);

    if (consoleErrors.length > 0) {
      record('Console & Page Errors', 'FAIL', consoleErrors.slice(0, 5).join(' | '));
    } else {
      record('Console & Page Errors', 'PASS', '0 unexpected console/page errors across all 7 contexts');
    }
  } finally {
    for (const c of contexts) await c.close().catch(() => {});
    await browser.close().catch(() => {});
    server.close();
  }

  const failed = results.filter((r) => r.status === 'FAIL');
  console.log(`\nSUMMARY [${BROWSER_ARG.toUpperCase()}]: PASS=${results.filter((r) => r.status === 'PASS').length}, FAIL=${failed.length}`);
  if (failed.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error('FATAL QA ERROR:', err);
  process.exit(1);
});
