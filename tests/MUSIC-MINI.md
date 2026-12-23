# Marvel Music Mini

Music Mini is optional. The library page renders a CSS record. Opening the record imports the player and its catalog with the current release ID. The film library remains mounted. The shared cinema open flag suspends music synchronously and releases the worker, player and current object URL. Leaving the cinema never resumes playback automatically.

## Sources and user controls

- **YouTube** entries have been curated from the official artist/label channels and associated Marvel productions. The release workflow checks the ID, title and publisher with oEmbed, then exercises the real, visible provider player. Availability and embedding can vary by territory. The app loads the official IFrame API on request, checks available video ID and title metadata when cued or playing (some providers return empty metadata while cued), then waits for a playing event. No audio is extracted, downloaded or cached by Music Mini. Closing the panel or hiding the page stops the video. If a provider refuses playback, use the link to its page. The illustrated sleeves are original UI art.
- **Nhạc riêng** contains three new instrumentals. These are independent compositions, not Marvel recordings. A worker synthesizes only the selected WAV. No audio file or API key is distributed.
- **Trên máy** plays the audio files selected with **+**. The file references and file favorites belong to the current session. The app does not upload them. Name a file `Artist - Title.ext` to display both fields.
- Volume, last selection and catalog favorites use `marvel.music.v1.*` on the current origin. Use **+ → Xuất danh sách yêu thích** and **+ → Nhập thêm bài yêu thích** to merge favorites on another origin without importing account or watch history. The existing desktop updater syncs code and catalog. There is no cloud account write.
- The player follows the document's theme. The current app starts with the dark class. On phones, drag the record vertically to move it away from a control. Native volume control may be required by the device.

## Verification

Use Node 24 and playwright-core. Start the application on loopback as described in tests/README.md. Set CHROME_PATH when needed.

```sh
node tests/music-mini-qa.mjs
node tests/music-performance.mjs
node --use-env-proxy tests/music-sources.mjs
node tests/music-live-provider.mjs
node tests/desktop-sync.mjs
```

MUSIC_URL overrides the target for player and performance tests. Set MUSIC_SHOTS to an existing output directory for PNG captures. Run against both a web server and an isolated build from desktop/build-local.mjs served by desktop/server.mjs. Do not replace an installed dist directory.

The offline suite tests real audio elements, source switches and denial of provider access. Its YouTube events are fixtures. The separate metadata test uses YouTube oEmbed and exits nonzero on an unavailable provider or title/publisher mismatch. The live provider test verifies real IFrame play/pause on an authorized connection. A passing result in the runner's region does not establish availability in Vietnam or on every account/device. The application stops the provider video when collapsed or hidden; it offers a link when playback is denied. Local and original music can continue when collapsed. No paid API is used.

The Linux performance check uses a fresh Chrome instance. CPU is process time over five seconds as a percentage of one logical core. PSS is the sum of proportional resident memory across readable Chrome processes. The heap and DOM counts are page metrics after garbage collection. These are observations for the whole application. A short run cannot rule out every leak.

## Release and rollback

Keep the feature branch out of production while any mandatory check is unresolved. Review the manifest and the matching _APP_VERSION. Verify the Pages cache test, clean desktop install, update, offline fallback and rollback before publishing. No launcher or database migration is required.

To discard a local preview, stop its server and return to the regular shortcut. For a future published rollback, revert the feature changes on a rollback branch. Assign a **newer** release ID in version.json and _APP_VERSION, refresh the entry cache key, and rerun the update and regression tests before publishing. The launcher rejects older IDs. The existing journal restores previous files after a failed desktop update. Do not clear browser data or remove the user's dist folder.

## Published release smoke

After the PR is merged, the workflow waits for GitHub Pages, checks that every manifest asset matches the repository byte-for-byte, and runs the bundled desktop launcher against the live release in an isolated temporary directory. No installed desktop app is modified.
