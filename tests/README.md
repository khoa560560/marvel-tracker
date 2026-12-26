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

## Rạp Marvel WebGL trên Linux

Dùng Node.js 22.7+ và Chromium có WebGL. Từ thư mục gốc, chạy `python3 -m http.server 5173 --bind 127.0.0.1`, sau đó chạy trong terminal khác

```sh
node tests/marvel-hall-qa.mjs
```

Đặt `CHROME_PATH` nếu Chromium nằm ngoài `/usr/bin/chromium`. Bài này kiểm tra va chạm, tải lại khi lỗi, điều khiển chuột/bàn phím và cảm ứng, đổi ghế, giải phóng WebGL và chuyển sang T1. Bài chạy trong phiên riêng, chặn kết nối Supabase và dùng danh mục tích hợp. Để kiểm tra truyền video giữa các máy, chạy thêm bộ Watch Party với quyền mạng phù hợp.

## Rạp Marvel trực tiếp

Mở `http://127.0.0.1:5173/?cinema=marvel` hoặc chọn **Rạp 3D → Marvel**. Bạn bè chỉ vào được phòng Marvel bằng link mời của chủ rạp (**Mời bạn / Xem chung**). Link mang mã phòng `room` và danh tính chủ rạp `host`, thiếu một trong hai thì link bị từ chối.

Với máy chủ local trên cổng 5173, chạy từ thư mục gốc bằng Chrome desktop. Đặt biến môi trường `CHROME_PATH` trỏ tới tệp thực thi nếu cần. Bài đầu kiểm tra cả khung nhìn desktop và mô phỏng mobile. Bài thứ hai cần tệp WebM có hình và tiếng. Ví dụ tạo tệp tạm với FFmpeg trên Linux rồi kiểm thử như sau.

```sh
node tests/marvel-hall-qa.mjs
ffmpeg -f lavfi -i testsrc2=size=480x270:rate=24 -f lavfi -i sine=frequency=440 -t 30 -c:v libvpx -c:a libopus /tmp/marvel-qa.webm
node tests/marvel-playback-qa.mjs /tmp/marvel-qa.webm
```

Các bài khác của rạp dùng chung máy chủ này, đổi địa chỉ bằng `QA_BASE`.

- `marvel-hall-motion.mjs`: chạy riêng bộ dựng hình. Kiểm tra chuyển động của bạn bè, ngồi và đứng, chuyển đèn, mức đồ họa, giải phóng tài nguyên và chế độ không có WebGL.
- `marvel-hall-light.mjs`: tệp ánh sáng nướng sẵn có khớp hình khối của rạp không (không cần trình duyệt).
- `marvel-room-guard.mjs`: đóng vai kẻ xấu trong phòng Supabase thật. Bài thử giả mạo chủ rạp hoặc khách khác, sửa, phát lại và mang gói tin sang phòng khác, gửi lệnh trái quyền, làm ngập phòng bằng danh tính giả. Chỉ chủ rạp được điều khiển phim.

Khi sửa hình khối phòng hoặc ghế trong `assets/marvel-hall.js`, hãy nướng lại ánh sáng bằng `node scripts/bake-marvel-light.mjs` rồi cập nhật hai mã kiểm trong `tests/marvel-hall-light.mjs`.

`room-isolation-qa.mjs` mở phòng Marvel và phòng T1 cùng dãy số để chắc hai bên không lẫn nhau. Hai phim được tạo ngay trong bài nên không phải tải về, chỉ cần mạng tới Supabase. `tabshare-matrix.mjs` và `cross-browser-t1.mjs` liệt kê bước hỏng trong `failed` và thoát với mã 1.

Bài phát phim mở một tab video thử trong phiên Chrome tách biệt và dùng cờ tự chọn đúng tên tab ngẫu nhiên để kiểm tra `getDisplayMedia`. Bài này kiểm tra luồng cục bộ, không xác minh hộp thoại cấp quyền thủ công hay WebRTC giữa hai máy. Bài Watch Party riêng dùng Supabase, cho phép đặt `QA_WEBM_URL` thành URL HTTP của video kiểm thử nếu máy không truy cập được Wikimedia.
