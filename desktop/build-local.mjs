import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const manifest = fs.readFileSync(path.join(root, 'version.json'));
const { version, assets } = JSON.parse(manifest);

// version.json lists the update payload. Desktop also needs the icons, images and knowledge pack.
const files = [
  ...assets,
  'apple-touch-icon.png', 'favicon.svg', 'marvel-tracker.ico',
  'pwa-192x192.png', 'pwa-512x512.png',
  'assets/marvel-logo.svg', 'assets/t1-logo.svg',
  ...[2013, 2015, 2016, 2023, 2024, 2025].map(year => `assets/t1-${year}.jpg`),
  'data/marvel-knowledge.json',
];
const payload = new Map([
  ['local-build.json', JSON.stringify({ version }) + '\n'],
  ['version.json', manifest],
]);
for (const file of files) {
  if (!/^(index\.html|manifest\.webmanifest|assets\/[\w-]+\.(js|css|svg|jpg|webp)|[\w-]+\.(png|ico|svg)|data\/marvel-knowledge\.json)$/.test(file)) {
    throw new Error(`Unexpected desktop asset: ${file}`);
  }
  const source = path.join(root, file);
  if (!fs.lstatSync(source).isFile()) throw new Error(`Expected a regular file: ${file}`);
  payload.set(file, fs.readFileSync(source));
}

// Reserve a fresh directory only after all source files have been read.
try {
  fs.mkdirSync(dist);
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.error(`Build stopped. Existing directory left untouched: ${dist}`);
  process.exit(1);
}
for (const [file, data] of payload) {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data, { flag: 'wx' });
}
console.log(`Marvel Tracker ${version} built in ${dist}`);
