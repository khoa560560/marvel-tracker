# Marvel Tracker — MCU Watchlist, 3D Watch Party & J.A.R.V.I.S. AI

Ứng dụng cá nhân theo dõi tiến độ phim MCU, rạp chiếu 3D Watch Party (**Marvel Cinema** & **T1 Legacy Arena**), và trợ lý AI fan cứng Marvel (**J.A.R.V.I.S. — Your Marvel Friend**).

- **Production Web (GitHub Pages):** https://khoa560560.github.io/marvel-tracker/
- **Repository:** https://github.com/khoa560560/marvel-tracker

## Cấu trúc mã nguồn
- `index.html`, `version.json`, `manifest.webmanifest`, `assets/` — Ứng dụng Web SPA (MCU Watchlist, Marvel Cinema, T1 Legacy Arena, Link Playback, Live Tab WebRTC, J.A.R.V.I.S. Chatbox).
- `supabase/functions/jarvis-chat/` — J.A.R.V.I.S. V2: Supabase Edge Function nối Gemini (`gemini-flash-lite-latest`), JWT người dùng thật, SSE, kiến thức theo ngày Việt Nam, tra cứu RSS bản tin miễn phí khi cần và không lưu nội dung chat. Không sử dụng công cụ Google Search grounding tính phí.
- `scripts/update-marvel-knowledge.mjs` & `data/marvel-knowledge.json` — Trình cập nhật kho kiến thức Marvel miễn phí (0 lượt Gemini API) từ TMDB, Wikipedia, MCU Wiki, Marvel Database và Google News RSS.
- `.github/workflows/update-marvel-knowledge.yml` — GitHub Actions Cron chạy mỗi 6 giờ (00:00 · 06:00 · 12:00 · 18:00 giờ VN).
- `desktop/server.mjs` & `desktop/start-marvel-tracker.vbs` — Bản desktop đồng bộ với GitHub Pages ở cổng `localhost:5173`.
- `tests/` — Bộ kiểm thử Watch Party & bộ 100 câu hỏi kiến thức Marvel (`jarvis-marvel-100-qa.json`).

## Cài đặt & Khôi phục từ GitHub
1. **Clone mã nguồn:**
   ```powershell
   git clone https://github.com/khoa560560/marvel-tracker.git D:\Marvel
   ```
2. **Đồng bộ desktop Windows với bản web**
   - Nếu đã cài tại `D:\MarvelTracker`, giải nén [MarvelTracker-Sync.zip](desktop/MarvelTracker-Sync.zip) và chạy `Cai-dong-bo.cmd` một lần bằng tài khoản Windows đang dùng. Cần Node.js 20 trở lên. Bộ cài giữ nguyên shortcut và chế độ cửa sổ, sao lưu launcher trong `launcher/backup-sync-*`.
   - Mỗi lần mở shortcut, launcher chờ kiểm tra bản phát hành. Nếu mất mạng, app dùng bản trên máy. Xem kết quả trong `launcher/last-update.txt`.
   - Khi máy chủ mới chạy, app kiểm tra mỗi hai phút ở giao diện chính, khi trở lại cửa sổ hoặc khi có mạng. Không ép tải lại khi xem phim. Máy chủ cũ còn chạy vẫn nhận bản mới khi mở shortcut.
   - Khi phát hành, cập nhật đồng thời `version.json` và `_APP_VERSION`, dùng cùng mã phiên bản cho hai nền tảng. Chạy `node tests/desktop-sync.mjs`. Bản phát triển có `local-build.json` được tách riêng.

   **Cài thủ công ở thư mục khác**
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
