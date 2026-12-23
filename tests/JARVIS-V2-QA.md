# J.A.R.V.I.S. V2 — QA và vận hành

- Giữ nguyên API chat SSE, model Gemini cấu hình hiện tại, Auth Supabase, và giao diện hiện có. Web/desktop dùng chung Edge Function.
- Ngày Việt Nam được lấy từ đồng hồ máy chủ (Asia/Ho_Chi_Minh), không tin ngày client gửi.
- Tra cứu chọn lọc qua Google News RSS công khai, chỉ gửi tên phim công khai + nhóm từ khóa cố định; không gửi nguyên văn tin nhắn, email, điện thoại, token hay lịch sử. Cache bộ tiêu đề trong RAM 10 phút; không lưu chat.
- Nguồn tra cứu RSS chỉ là tiêu đề, có thể chậm/thiếu hoặc không truy cập được. Không được coi là đọc toàn văn hay bằng chứng xác nhận tuyệt đối. Fallback kho kiến thức cũ và thông tin phát hành đã xác minh; nói rõ khi chưa chắc. Dữ liệu TMDB chỉ là tham khảo. Không sử dụng Gemini Google Search grounding hoặc đổi billing. Chỉ một lượt Gemini thông thường mỗi câu; lỗi 503 có một lần thử lại, 429 dừng.
- Chế độ spoiler chỉ cho phép theo tin nhắn hiện tại hoặc yêu cầu rõ trong lịch sử phiên: "cho phép spoiler", "không spoiler". Không nhớ lựa chọn qua phiên mới.
- Thông tin Doomsday (ngay cả trong bài kiểm thử ngày 17/12/2026): suất chiếu sớm được báo trước từ 17/12, khởi chiếu chính thức 18/12. Không hardcode câu trả lời; sử dụng các bản ghi dẫn nguồn.

## Kiểm thử không tốn API quota

```sh
deno check supabase/functions/jarvis-chat/index.ts
deno test --allow-env --allow-net=esm.sh tests/jarvis-v2-knowledge.test.mjs tests/jarvis-v2-handler.test.ts
```

Các test handler mock toàn bộ HTTP, không gọi Gemini thật hay ghi dữ liệu Supabase. Sau khi QA đạt, deploy Edge Function với JWT verification như bản hiện tại (handler tự xác thực bằng supabase.auth.getUser()). Kiểm tra `GET` health có `knowledgeRevision` và `freeLiveNewsLookup`, sau đó kiểm thử chat thực tế bằng một phiên Google đã đăng nhập: hỏi về phim đã xem ngày 17/12, yêu cầu spoiler, từ chối spoiler, hỏi tin mới, hỏi lore thường, và theo dõi nguồn/429/503.

Không lưu token, secret, API key hoặc kết quả chat thật vào Git.
