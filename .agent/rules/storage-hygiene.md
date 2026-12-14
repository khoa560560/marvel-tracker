# MARVEL TRACKER — PROJECT STORAGE & HYGIENE RULES

Áp dụng riêng cho dự án Marvel Tracker (`D:\Marvel`), không áp dụng sang các dự án khác:

1. **GitHub là nơi lưu trữ chính:** Mọi mã nguồn, Edge Function, workflow, script và tài liệu hợp lệ phải lưu qua Git commit/branch/tag trên `github.com/khoa560560/marvel-tracker`.
2. **Không tạo bản sao local trùng lặp:** Không tạo các thư mục copy dự án hay file `.bak` lâu dài; dùng Git branch/tag làm điểm khôi phục.
3. **Dọn artifact kiểm thử sau nghiệm thu:** Xóa screenshot, video quay màn hình (`*.mp4`), log kiểm thử và `node_modules` tạm trong thư mục scratch ngay sau khi đã kiểm chứng và báo cáo xong.
4. **Bảo vệ Runtime Desktop & Dữ liệu:** Luôn giữ nguyên `%LocalAppData%\MarvelTracker\launcher\` và `dist/` đang chạy, không xóa `D:\Marvel\.git`, không chạy tác vụ dọn nền gây tốn RAM/CPU.
5. **Bảo mật tuyệt đối trước khi push:** Không bao giờ commit API key, token, `.env`, cookie, browser profile hay dữ liệu cá nhân.
