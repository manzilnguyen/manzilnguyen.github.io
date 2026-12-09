## Ứng dụng LLM mở ra bề mặt tấn công hoàn toàn mới

Trong bảo mật web truyền thống, lập trình viên đã quen với ranh giới khá rõ giữa **mã lệnh (code)** và **dữ liệu (data)** — ví dụ dùng Parameterized Query để chặn SQL Injection.

Nhưng với LLM, ranh giới này bị xóa nhòa: **chỉ dẫn hệ thống (System Prompt) và dữ liệu đầu vào của người dùng cùng đi chung qua một luồng văn bản duy nhất**. Từ đó nảy sinh những nhóm rủi ro đặc thù được tổng hợp trong bộ **OWASP Top 10 for LLM Applications**.

## 1. Prompt Injection trực tiếp và gián tiếp (Indirect Prompt Injection)

Đây là rủi ro nổi tiếng và khó xử lý triệt để nhất của ứng dụng AI:

- **Trực tiếp:** Người dùng cố tình gửi câu lệnh yêu cầu mô hình bỏ qua chỉ dẫn ban đầu để thay đổi hành vi ứng dụng.
- **Gián tiếp (nguy hiểm hơn nhiều cho AI Agent & RAG):** Ứng dụng AI của bạn đọc một trang web, email hoặc file PDF bên ngoài có chèn sẵn câu chỉ dẫn ẩn. Khi mô hình đọc tài liệu đó để tóm tắt, nó có thể nhầm nội dung trong tài liệu là mệnh lệnh thật và gọi công cụ sai mục đích.

### Hướng phòng thủ thực tế
- **Không đặt bí mật hoặc quyền truy cập dựa trên "niềm tin vào prompt":** Phân quyền (Authorization) phải được kiểm tra cứng ở tầng backend **bên ngoài LLM**, không bao giờ giao cho LLM tự quyết định xem user A có được đọc dữ liệu của user B hay không.
- **Đánh dấu rõ ranh giới dữ liệu:** Bọc dữ liệu không tin cậy trong cấu trúc phân tách rõ ràng và coi mọi văn bản lấy từ bên ngoài là dữ liệu thuần, không phải lệnh thực thi.

## 2. Xử lý đầu ra không an toàn (Improper Output Handling)

Nhiều lập trình viên tin tưởng tuyệt đối văn bản do LLM trả về rồi đem nhúng thẳng vào HTML (`innerHTML`), câu lệnh SQL hoặc lệnh Shell. Nếu đầu ra chứa mã độc (từ tấn công gián tiếp hoặc lỗi sinh code), ứng dụng lập tức dính **XSS, SQLi hoặc Command Injection**.

```javascript
// NGUY HIỂM: Đổ thẳng văn bản từ LLM vào DOM
// container.innerHTML = llmResponse;

// AN TOÀN: Escape HTML trước khi render, hoặc lọc URL nghiêm ngặt
function safeRenderText(container, llmResponse) {
  container.textContent = llmResponse;
}
```

Nguyên tắc vàng: **Luôn coi đầu ra của LLM là dữ liệu không đáng tin cậy (untrusted input)** giống hệt dữ liệu người dùng nhập từ biểu mẫu.

## 3. Lộ thông tin nhạy cảm (Sensitive Information Disclosure)

Rủi ro rò rỉ dữ liệu trong ứng dụng AI thường đến từ 3 chỗ:

1. **Gửi thẳng dữ liệu nhạy cảm (PII, API key, tài liệu nội bộ) sang Cloud API** mà chưa lọc/ẩn danh hoặc chưa kiểm tra chính sách lưu log của nhà cung cấp.
2. **RAG không kiểm tra quyền truy cập (Broken Access Control in Vector DB):** Mọi tài liệu công ty bị nhét chung vào một Vector Database; nhân viên bình thường hỏi chatbot lại kéo ra đoạn trích từ tài liệu mật của phòng khác.
3. **Ghi nhớ dữ liệu huấn luyện:** Fine-tune mô hình trên dữ liệu cá nhân chưa làm sạch khiến mô hình có thể vô tình lặp lại thông tin nhạy cảm.

## 4. Trao quá nhiều quyền cho Agent (Excessive Agency)

Khi tích hợp Function Calling / Tool Use / MCP:

- Chỉ cung cấp tập công cụ **tối thiểu đúng nhu cầu** (ví dụ chatbot hỗ trợ tra cứu chỉ được cấp hàm `READ`, tuyệt đối không cấp hàm `DELETE` hay `EXECUTE_SQL` tự do).
- Kiểm tra hợp lệ tham số (schema validation, allowlist đường dẫn/tên miền) ngay trong code backend trước khi thực thi bất kỳ tool nào.
- Bắt buộc người dùng xác nhận với các thao tác ghi, xóa, chuyển tiền hoặc gửi dữ liệu ra bên ngoài.

## Checklist bảo mật nhanh trước khi đưa ứng dụng LLM lên chạy thật

- [ ] API key được lưu ở backend/biến môi trường, không lộ ra frontend client.
- [ ] Mọi truy vấn RAG đều lọc theo quyền (`user_id` / `role`) ở tầng cơ sở dữ liệu trước khi đưa vào prompt.
- [ ] Đầu ra LLM được escape/sanitize trước khi render HTML hoặc chạy Markdown.
- [ ] Mọi Tool/Function đều có kiểm tra tham số chặt, giới hạn tốc độ (rate limit) và ghi nhật ký truy vết.

> Bảo mật LLM không có "viên đạn bạc" ở tầng prompt — bảo mật thật nằm ở kiến trúc phần mềm cổ điển bao quanh mô hình: phân quyền chặt, tách dữ liệu, sandbox công cụ và kiểm soát đầu ra.
