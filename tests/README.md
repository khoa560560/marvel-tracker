# Watch Party & T1 Legacy Arena QA Suite

Bộ kiểm thử tự động có thể chạy lại cho hệ thống Watch Party (link playback, WebRTC chia sẻ tab, không remount khi đổi ánh sáng/góc nhìn, hồi quy Marvel Cinema).

## Cách chạy

1. Cài `playwright-core` (chỉ cần 1 lần, dùng Chrome hoặc Cốc Cốc đã cài sẵn trên máy):
   ```powershell
   npm install --no-save playwright-core
   ```
2. Chạy trên Google Chrome:
   ```powershell
   node tests/watch-party-qa.mjs chrome
   ```
3. Chạy trên Cốc Cốc:
   ```powershell
   node tests/watch-party-qa.mjs coccoc
   ```

## Lưu ý trung thực kiểm thử
- Luồng `getDisplayMedia` trong test tự động dùng `canvas.captureStream(20)` + `AudioContext` (440Hz) đi qua `RTCPeerConnection` + Supabase Realtime thật vì trình duyệt headless không thể bấm hộp thoại chọn tab của hệ điều hành.
- Hộp thoại chọn tab OS thật và âm thanh loa vật lý cần kiểm tra thủ công trên Chrome/Cốc Cốc thật.
