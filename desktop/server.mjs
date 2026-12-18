import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const LOCAL_BUILD = fs.existsSync(path.join(DIST_DIR, 'local-build.json'));
const PORT = 5173;
const REMOTE_BASE = 'https://khoa560560.github.io/marvel-tracker/';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

async function syncFromGitHubPages() {
  try {
    const localVerPath = path.join(DIST_DIR, 'version.json');
    let localVer = '';
    if (fs.existsSync(localVerPath)) {
      try { localVer = JSON.parse(fs.readFileSync(localVerPath, 'utf8')).version || ''; } catch {}
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const vr = await fetch(`${REMOTE_BASE}version.json?t=${Date.now()}`, { signal: ctrl.signal, cache: 'no-store' });
    clearTimeout(timer);
    if (!vr.ok) return;
    const remote = await vr.json();
    if (!remote || !remote.version || remote.version === localVer) return;

    const files = Array.isArray(remote.assets) ? remote.assets : ['index.html', 'manifest.webmanifest', 'assets/index-LiveTmdb2.js', 'assets/index-D_ZjDGD4.css'];
    for (const rel of files) {
      if (rel.includes('..') || rel.startsWith('/')) continue;
      const r = await fetch(`${REMOTE_BASE}${rel}?t=${Date.now()}`, { cache: 'no-store' });
      if (!r.ok) return;
      const buf = Buffer.from(await r.arrayBuffer());
      const dest = path.join(DIST_DIR, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      const tmp = dest + '.tmp';
      fs.writeFileSync(tmp, buf);
      fs.renameSync(tmp, dest);
    }
    fs.writeFileSync(localVerPath, JSON.stringify(remote, null, 2));
  } catch {
    // Offline or timeout — continue serving local dist seamlessly
  }
}

const server = http.createServer((req, res) => {
  if (LOCAL_BUILD) res.setHeader('X-Marvel-Build', 'local');
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);

  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('Internal Server Error');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store, no-cache, must-revalidate' });
    res.end(data);
  });
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    process.exit(0);
  }
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', () => {
  if (!LOCAL_BUILD) syncFromGitHubPages();
});
