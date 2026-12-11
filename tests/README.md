# Watch Party & T1 Legacy Arena QA Suites

Bộ kiểm thử tự động có thể chạy lại cho hệ thống Watch Party (Chrome, Cốc Cốc, Cross-Browser, không remount player, hồi quy Marvel Cinema).

## Cài đặt 1 lần

```powershell
npm install --no-save playwright-core
```

## Các bộ kiểm thử

1. **Regression nhanh (Parser, WebM Audio, No-Remount, WebRTC, Marvel):**
   ```powershell
   node tests/watch-party-qa.mjs chrome
   node tests/watch-party-qa.mjs coccoc
   ```
2. **Ma trận Chrome / Cốc Cốc (1 Host + 2 Viewer + Late Joiner + Offline/Reconnect + Switch Link ↔ Tab + Stop, cả Marvel & T1):**
   ```powershell
   node tests/tabshare-matrix.mjs chrome
   node tests/tabshare-matrix.mjs coccoc
   ```
3. **Cross-Browser (Cốc Cốc Host ↔ Chrome & Cốc Cốc Viewers trên T1):**
   ```powershell
   node tests/cross-browser-t1.mjs
   ```

## Nguyên tắc báo cáo trung thực
- Các bài test phân biệt rõ `FIRST_ATTEMPT_PASS` với `SLOW_CONNECTING` / `FAIL_NO_STREAM` (không gộp kết nối chậm/phải retry thành PASS tuyệt đối).
- Luồng `getDisplayMedia` trong test tự động dùng `canvas.captureStream(20)` + `AudioContext` (440Hz) qua `RTCPeerConnection` + Supabase Realtime thật; hộp thoại chọn tab OS thật và âm thanh loa vật lý phải kiểm thử thủ công.
