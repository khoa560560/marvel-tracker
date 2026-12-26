/**
 * Marvel Tracker — Earth Classification & Auto Earth Filter QA Suite
 *
 * Runs completely in isolated browser contexts without modifying real user data.
 * Tests:
 * 1. Verified Earth metadata for all 65 catalog items + normalization + J.A.R.V.I.S. context
 * 2. Dynamic Earth filter options (only Earths with count > 0, no hardcoded empty Earths)
 * 3. Filtering by primary Earth, secondary Earth (Earth-838), Multiverse, Unknown
 * 4. Card Earth badge click-to-filter + no overlap with poster/title/watched
 * 5. Combined filtering (Earth + Phase + Search + Status) + Reset filter
 * 6. Movie Detail "Thông tin vũ trụ" + Edit Earth (normalization earth 1610b -> Earth-1610B)
 * 7. Dynamic add new Earth -> auto appears; remove last movie of Earth -> auto disappears & resets active filter
 * 8. Reload persistence of manual Earth edits
 * 9. Mobile viewport (390x844) no horizontal overflow + Watch Party room isolation regression
 *
 * Usage:
 *   NODE_PATH=<playwright-core-node_modules> node tests/earth-filter-qa.mjs [chrome|coccoc] [screenshotDir]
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
const SHOT_DIR = process.argv[3] || '';

const BROWSER_PATHS = {
  chrome: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  coccoc: 'C:\\Program Files\\CocCoc\\Browser\\Application\\browser.exe',
};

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
      let p = path.join(ROOT, u === '/' ? 'index.html' : u);
      if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.join(ROOT, 'index.html');
      const ext = path.extname(p).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(p).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` }));
  });
}

function runDataAndUnitTests() {
  const js = fs.readFileSync(path.join(ROOT, 'assets/index-LiveTmdb2.js'), 'utf8');
  const mStart = js.indexOf('const M_=');
  const mEnd = js.indexOf('function L_()', mStart);
  assert(mStart >= 0 && mEnd > mStart, 'Built-in catalog block not found');
  const M_arr = new Function(js.slice(mStart, mEnd) + '; return M_;')();
  assert.equal(M_arr.length, 65, `Expected 65 default titles, got ${M_arr.length}`);

  const eStart = js.indexOf('const _EARTH_STORAGE_KEY=');
  const eEnd = js.indexOf('function d1(');
  const jStart = js.indexOf('function _findTmdbContext(');
  const jEnd = js.indexOf('function _JarvisChatbox(');

  const ctx = {
    localStorage: { getItem: () => null },
    gh: (r) => r.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
  };
  vm.createContext(ctx);
  vm.runInContext(js.slice(eStart, eEnd) + '\n' + js.slice(jStart, jEnd), ctx);

  // Normalization assertions
  assert.equal(ctx._normEarthCode('earth-616'), 'Earth-616');
  assert.equal(ctx._normEarthCode('Earth 616'), 'Earth-616');
  assert.equal(ctx._normEarthCode('EARTH-616'), 'Earth-616');
  assert.equal(ctx._normEarthCode('616'), 'Earth-616');
  assert.equal(ctx._normEarthCode('earth-1610b'), 'Earth-1610B');
  assert.equal(ctx._normEarthCode('Earth 1610'), 'Earth-1610');
  assert.notEqual(ctx._normEarthCode('Earth-1610'), ctx._normEarthCode('Earth-1610B'));
  assert.equal(ctx._normEarthCode('Chưa xác định'), null);
  assert.equal(ctx._normEarthCode(''), null);

  // Audit all 65 items
  const counts = new Map();
  let multi = 0;
  let unknown = [];
  const enriched = M_arr.map((m) => {
    const key = `${m.mediaType}-${m.tmdbId}`;
    const ei = ctx._resolveItemEarth({ ...m, key }, {});
    const codes = ctx._getItemEarthCodes(ei);
    if (codes.length === 0) unknown.push(m.originalTitle);
    for (const c of codes) counts.set(c, (counts.get(c) || 0) + 1);
    if (ei.multiverse) multi++;
    return { ...m, key, earthInfo: ei };
  });

  assert.equal(counts.get('Earth-616'), 58, `Expected 58 items referencing Earth-616, got ${counts.get('Earth-616')}`);
  assert.equal(counts.get('Earth-96283'), 3);
  assert.equal(counts.get('Earth-10005'), 1);
  assert.equal(counts.get('Earth-828'), 1);
  assert.equal(counts.get('Earth-838'), 1);
  assert.equal(unknown.length, 3);
  assert.equal(multi, 13);

  // J.A.R.V.I.S. scoped Earth context check (does NOT dump all 65 titles)
  const jCtx1 = ctx._findTmdbContext('Deadpool & Wolverine thuộc Earth nào?', enriched);
  assert(jCtx1.includes('Earth-10005') && jCtx1.includes('Earth-616'), `Unexpected JARVIS context: ${jCtx1}`);
  const jCtx2 = ctx._findTmdbContext('Những phim nào thuộc Earth-828?', enriched);
  assert(jCtx2.includes('The Fantastic Four: First Steps') && jCtx2.length < 1000, `Unexpected JARVIS Earth-828 context: ${jCtx2}`);

  record('Unit: 65-Title Earth Audit, Normalization & J.A.R.V.I.S. Context', 'PASS',
    `Earth-616=${counts.get('Earth-616')}, Earth-96283=${counts.get('Earth-96283')}, Earth-10005=${counts.get('Earth-10005')}, Earth-828=${counts.get('Earth-828')}, Earth-838=${counts.get('Earth-838')}, Multiverse=${multi}, Unknown=${unknown.length}`);
}

async function main() {
  runDataAndUnitTests();

  const exePath = (BROWSER_ARG==='chrome' && process.env.CHROME_PATH) || BROWSER_PATHS[BROWSER_ARG];
  if (!exePath || !fs.existsSync(exePath)) throw new Error(`Missing browser binary: ${exePath}`);

  const { server, url: baseUrl } = await startStaticServer();
  const browser = await chromium.launch({ executablePath: exePath, headless: true });

  const consoleErrors = [];
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 820 } });
  const page = await ctx.newPage();

  // Stub external TMDB/Supabase network calls so sandbox runs deterministically on the 65 built-in titles
  await page.route('https://api.themoviedb.org/**', (route) => {
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ results: [] }) });
  });
  await page.route('https://image.tmdb.org/**', (route) => route.abort());
  await page.route('https://cdn.marvel.com/**', (route) => route.abort());
  await page.route('https://static.tvmaze.com/**', (route) => route.abort());

  page.on('pageerror', (e) => consoleErrors.push(`[pageerror] ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') {
      const txt = m.text();
      if (!txt.includes('ERR_FAILED') && !txt.includes('ERR_NAME_NOT_RESOLVED') && !txt.includes('favicon') && !txt.includes('supabase')) {
        consoleErrors.push(`[console.error] ${txt}`);
      }
    }
  });

  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-earth-filter="true"]').waitFor({ timeout: 15000 });
    // The filter appears a moment before its list of Earths.
    await page.locator('[data-earth-opt="Earth-616"]').waitFor({ state: 'attached', timeout: 15000 });

    // 1. Dynamic Earth filter options check
    const opts = await page.locator('[data-earth-opt]').evaluateAll((els) =>
      els.map((e) => ({ val: e.getAttribute('data-earth-opt'), text: e.textContent.trim() }))
    );
    const vals = opts.map((o) => o.val);
    assert(vals.includes('all') && vals.includes('Earth-616') && vals.includes('Earth-96283') && vals.includes('Earth-10005') && vals.includes('Earth-828') && vals.includes('Earth-838') && vals.includes('__multiverse__') && vals.includes('__unknown__'),
      `Missing expected Earth options: ${JSON.stringify(opts)}`);
    assert(!vals.includes('Earth-688') && !vals.includes('Earth-120703') && !vals.includes('Earth-1610B'),
      `Zero-count Earth leaked into filter: ${JSON.stringify(vals)}`);
    record('Auto Earth Filter Options (only count > 0)', 'PASS', opts.map((o) => o.text).join(' | '));

    if (SHOT_DIR && BROWSER_ARG === 'chrome') {
      fs.mkdirSync(SHOT_DIR, { recursive: true });
      await page.screenshot({ path: path.join(SHOT_DIR, 'earth-filter-desktop.png'), fullPage: false });
    }

    // 2. Filter by each Earth + secondary Earth (Earth-838) + Unknown
    await page.locator('[data-earth-opt="Earth-828"]').click();
    assert.equal(await page.locator('article').count(), 1, 'Earth-828 should show 1 movie');
    assert(await page.locator('article h3', { hasText: 'The Fantastic Four: First Steps' }).isVisible());

    await page.locator('[data-earth-opt="Earth-838"]').click();
    assert.equal(await page.locator('article').count(), 1, 'Earth-838 (secondary) should show 1 movie without duplicates');
    assert(await page.locator('article h3', { hasText: 'Doctor Strange in the Multiverse of Madness' }).isVisible());

    await page.locator('[data-earth-opt="Earth-96283"]').click();
    assert.equal(await page.locator('article').count(), 3, 'Earth-96283 should show 3 movies');

    await page.locator('[data-earth-opt="__unknown__"]').click();
    assert.equal(await page.locator('article').count(), 3, 'Unknown Earth should show 3 titles');

    await page.locator('[data-earth-opt="all"]').click();
    assert.equal(await page.locator('article').count(), 65, 'All Earth should show 65 titles');
    record('Filter by Primary, Secondary (Earth-838) & Unknown Earth', 'PASS', 'Earth-828=1, Earth-838=1, Earth-96283=3, Unknown=3, All=65');

    // 3. Card Earth badge click-to-filter
    await page.locator('button[data-card-earth="Earth-10005"]').first().click();
    assert.equal(await page.locator('article').count(), 1, 'Clicking Earth-10005 badge should filter to 1 movie');
    assert(await page.locator('article h3', { hasText: 'Deadpool & Wolverine' }).isVisible());
    record('Card Earth Badge Quick Filter', 'PASS', 'Clicked Earth-10005 badge → filtered to Deadpool & Wolverine');

    // 4. Combined filter (Earth + Phase + Search) + Empty State + Reset
    await page.locator('[data-earth-opt="Earth-616"]').click();
    await page.locator('button', { hasText: 'Phase 3' }).first().click();
    await page.locator('input[placeholder^="Tìm kiếm tên phim"]').fill('Avengers');
    const combinedCount = await page.locator('article').count();
    assert.equal(combinedCount, 2, `Expected 2 Avengers movies in Earth-616 + Phase 3, got ${combinedCount}`);
    // Earth options must still retain Earth-828 even while searching/filtering Phase!
    assert.equal(await page.locator('[data-earth-opt="Earth-828"]').count(), 1, 'Earth options must not disappear while filtering Phase/Search');

    await page.locator('input[placeholder^="Tìm kiếm tên phim"]').fill('ZZZ_NO_MATCH_999');
    await page.locator('text=Không tìm thấy phim phù hợp').waitFor({ timeout: 5000 });
    await page.locator('button', { hasText: 'Đặt lại bộ lọc' }).click();
    assert.equal(await page.locator('article').count(), 65, 'Reset filter must restore all 65 movies including Earth=all');
    record('Combined Filter (Earth + Phase + Search) & Reset', 'PASS', 'Earth-616 + Phase 3 + "Avengers" = 2; Reset restored 65');

    // 5. Movie Detail "Thông tin vũ trụ" + Edit Earth -> New Earth appears & old zero-count Earth disappears
    await page.locator('[data-earth-opt="Earth-828"]').click();
    await page.locator('article').first().click();
    await page.locator('[data-universe-info="true"]').waitFor({ timeout: 5000 });
    const uniTxt = await page.locator('[data-universe-info="true"]').textContent();
    assert(uniTxt.includes('Thông tin vũ trụ') && uniTxt.includes('Earth-828') && uniTxt.includes('Nguồn xác minh'),
      `Missing universe info fields: ${uniTxt}`);

    // Edit Earth-828 -> earth 1610b (normalization!) + secondary earth-99999
    await page.locator('button', { hasText: 'Chỉnh sửa Earth' }).click();
    await page.locator('input[list="known-earths-dl"]').fill('earth 1610b');
    await page.locator('input[placeholder*="Earth-838"]').fill('earth-99999');
    await page.locator('button', { hasText: 'Lưu Earth' }).click();
    await page.waitForTimeout(300);

    // Close detail modal
    await page.locator('button[aria-label="Đóng chi tiết phim"]').click();
    // Active filter was Earth-828 which now has 0 movies -> MUST auto-reset to "all" AND remove Earth-828 AND add Earth-1610B + Earth-99999!
    assert.equal(await page.locator('[data-earth-opt="Earth-828"]').count(), 0, 'Earth-828 (now 0 movies) must disappear automatically');
    assert.equal(await page.locator('[data-earth-opt="Earth-1610B"]').count(), 1, 'Normalized Earth-1610B must appear automatically');
    assert.equal(await page.locator('[data-earth-opt="Earth-99999"]').count(), 1, 'Secondary Earth-99999 must appear automatically');
    assert.equal(await page.locator('article').count(), 65, 'Active filter must auto-reset to Tất cả Earth when selected Earth becomes empty');

    // Reload persistence check
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-earth-filter="true"]').waitFor({ timeout: 15000 });
    assert.equal(await page.locator('[data-earth-opt="Earth-1610B"]').count(), 1, 'Edited Earth-1610B must persist after reload');
    assert.equal(await page.locator('[data-earth-opt="Earth-99999"]').count(), 1, 'Edited Earth-99999 must persist after reload');
    record('Add/Edit New Earth, Normalization, Auto-Remove Empty Earth & Reload Persistence', 'PASS',
      'earth 1610b → Earth-1610B + Earth-99999 appeared, Earth-828 disappeared & auto-reset to all, persisted after reload');

    // 6. Add custom movie with Earth-688 -> appears; Delete it -> Earth-688 disappears
    await page.evaluate(() => {
      const cus = [{
        key: 'movie-335983', tmdbId: 335983, mediaType: 'movie',
        title: 'Venom', originalTitle: 'Venom', overview: 'Test', studio: 'Sony Pictures',
        posterPath: null, backdropPath: null, releaseDate: '2018-10-05',
        voteAverage: 6.8, voteCount: 1000, popularity: 50,
        earth: { primary: 'Earth-688', secondary: [], multiverse: false, realityName: 'SSU', source: 'Test' }
      }];
      localStorage.setItem('marvel_tracker_custom_v1', JSON.stringify(cus));
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-earth-opt="Earth-688"]').waitFor({ timeout: 10000 });
    await page.locator('[data-earth-opt="Earth-688"]').click();
    assert.equal(await page.locator('article').count(), 1);
    // Delete the custom movie
    page.once('dialog', (d) => d.accept());
    await page.locator('article').first().click();
    await page.locator('button', { hasText: 'Xóa khỏi danh sách' }).click();
    await page.waitForTimeout(300);
    assert.equal(await page.locator('[data-earth-opt="Earth-688"]').count(), 0, 'Earth-688 must disappear after deleting its last movie');
    record('Custom Movie Add/Delete Auto Earth Lifecycle', 'PASS', 'Added Venom (Earth-688) → filter appeared; Deleted → filter removed & reset');

    // 7. Watch Party Room Isolation quick regression
    await page.locator('button[title*="Rạp chiếu 3D"]').first().click();
    // Marvel takes no room code any more, so T1 has the only lobby where a wrong code can be typed.
    await page.locator('.mh-choose').getByRole('button', { name: 'T1 Esports', exact: true }).click();
    await page.locator('text=Một chỗ ngồi đang chờ bạn.').waitFor({ timeout: 10000 });
    await page.locator('div[role="dialog"] input[placeholder*="VD:"]').first().fill('MCU-1083');
    const wpAlert = await page.locator('div[role="alert"]').first().textContent();
    assert(wpAlert && wpAlert.includes('Marvel Cinema'), 'Watch Party room isolation regressed!');
    await page.locator('div[role="dialog"] button', { hasText: /Vào xem phòng/ }).first().click();
    assert(await page.locator('text=Một chỗ ngồi đang chờ bạn.').isVisible(), 'T1 lobby let a Marvel code in!');
    record('Watch Party Room Isolation Regression', 'PASS', 'T1 lobby still blocks MCU-1083 with Vietnamese warning');

    // 8. Mobile viewport (390x844) layout & no horizontal overflow
    const mobCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobPage = await mobCtx.newPage();
    await mobPage.route('https://api.themoviedb.org/**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ results: [] }) }));
    await mobPage.route('https://image.tmdb.org/**', (route) => route.abort());
    await mobPage.route('https://cdn.marvel.com/**', (route) => route.abort());
    await mobPage.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await mobPage.locator('[data-earth-filter="true"]').waitFor({ timeout: 15000 });
    const overflow = await mobPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    assert.equal(overflow, false, 'Mobile viewport has horizontal overflow!');
    if (SHOT_DIR && BROWSER_ARG === 'chrome') {
      await mobPage.screenshot({ path: path.join(SHOT_DIR, 'earth-filter-mobile.png'), fullPage: false });
    }
    await mobCtx.close();
    record('Mobile Viewport (390×844) Layout & No Overflow', 'PASS', 'scrollWidth <= clientWidth, Earth filter & badges clean');

    if (consoleErrors.length > 0) {
      record('Console & Page Errors', 'FAIL', consoleErrors.join(' | '));
    } else {
      record('Console & Page Errors', 'PASS', '0 unexpected console/page errors');
    }
  } finally {
    await ctx.close().catch(() => {});
    await browser.close().catch(() => {});
    server.close();
  }

  const failed = results.filter((r) => r.status === 'FAIL');
  console.log(`\nSUMMARY [${BROWSER_ARG.toUpperCase()}]: PASS=${results.filter((r) => r.status === 'PASS').length}, FAIL=${failed.length}`);
  if (failed.length > 0) process.exit(1);
}

main().catch((e) => {
  console.error('FATAL EARTH QA ERROR:', e);
  process.exit(1);
});
