# Marvel Tracker — MCU Watchlist, 3D Watch Party & J.A.R.V.I.S. AI

Ứng dụng cá nhân theo dõi tiến độ phim MCU, rạp chiếu 3D Watch Party (**Marvel Cinema** & **T1 Legacy Arena**), và trợ lý AI fan cứng Marvel (**J.A.R.V.I.S. — Your Marvel Friend**).

- **Production Web (GitHub Pages):** https://khoa560560.github.io/marvel-tracker/
- **Repository:** https://github.com/khoa560560/marvel-tracker

## Cấu trúc mã nguồn
- `index.html`, `version.json`, `manifest.webmanifest`, `assets/` — Ứng dụng Web SPA (MCU Watchlist, Marvel Cinema, T1 Legacy Arena, Link Playback, Live Tab WebRTC, J.A.R.V.I.S. Chatbox).
- `supabase/functions/jarvis-chat/index.ts` — Supabase Edge Function nối Gemini API (`gemini-flash-lite-latest`), xác thực JWT người dùng thật, tối ưu token (`usageMetadata`), trí nhớ tạm RAM-only.
- `scripts/update-marvel-knowledge.mjs` & `data/marvel-knowledge.json` — Trình cập nhật kho kiến thức Marvel miễn phí (0 lượt Gemini API) từ TMDB, Wikipedia, MCU Wiki, Marvel Database và Google News RSS.
- `.github/workflows/update-marvel-knowledge.yml` — GitHub Actions Cron chạy mỗi 6 giờ (00:00 · 06:00 · 12:00 · 18:00 giờ VN).
- `desktop/server.mjs` & `desktop/start-marvel-tracker.vbs` — Launcher App Desktop nhẹ (~1.16 MB, cổng `localhost:5173`, tự đồng bộ `version.json` từ GitHub Pages, cửa sổ Windows bình thường).
- `tests/` — Bộ kiểm thử Watch Party & bộ 100 câu hỏi kiến thức Marvel (`jarvis-marvel-100-qa.json`).

## Cài đặt & Khôi phục từ GitHub
1. **Clone mã nguồn:**
   ```powershell
   git clone https://github.com/khoa560560/marvel-tracker.git D:\Marvel
   ```
2. **Khôi phục App Desktop Windows:**
   - Chép `desktop/server.mjs` và `desktop/start-marvel-tracker.vbs` vào `%LocalAppData%\MarvelTracker\launcher\`.
   - Chép `index.html`, `version.json`, `manifest.webmanifest`, `assets/` vào `%LocalAppData%\MarvelTracker\dist\`.
   - Tạo shortcut Desktop trỏ tới `wscript.exe "%LocalAppData%\MarvelTracker\launcher\start-marvel-tracker.vbs"`.
3. **Cấu hình J.A.R.V.I.S. Backend (Supabase):**
   - Nạp secret `GEMINI_API_KEY` (Free Tier từ Google AI Studio) vào **Supabase → Edge Functions → Secrets**.
   - Triển khai `supabase/functions/jarvis-chat/index.ts` với `Verify JWT with legacy secret = OFF` (hàm tự xác thực JWT người dùng thật qua `supabase.auth.getUser()`).
4. **Cập nhật kiến thức Marvel thủ công (tùy chọn):**
   ```powershell
   node scripts/update-marvel-knowledge.mjs
   ```
