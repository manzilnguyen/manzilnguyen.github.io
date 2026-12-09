## Vì sao AI càng mạnh, bài toán An toàn càng khó?

Nhiều người cho rằng chỉ cần huấn luyện mô hình đủ lớn là AI sẽ tự động "khôn và đúng". Thực tế kỹ thuật cho thấy điều ngược lại: **năng lực (capability)** và **sự căn chỉnh đúng mục tiêu (alignment)** là hai trục hoàn toàn khác nhau.

Một mô hình có khả năng lập trình, lập luận và lập kế hoạch rất mạnh nhưng hiểu lệch mục tiêu hoặc quá tự tin vào dữ liệu sai có thể gây ra rủi ro lớn hơn nhiều so với một mô hình yếu. Đó là lý do **AI Safety (An toàn AI)** trở thành nhánh kỹ thuật bắt buộc trong mọi hệ thống AI nghiêm túc.

## 1. Ba nguồn rủi ro phổ biến nhất của mô hình hiện đại

### Hallucination (Bịa thông tin một cách thuyết phục)
LLM được huấn luyện để sinh chuỗi văn bản có xác suất cao và trôi chảy, không phải để tra cứu cơ sở dữ liệu sự thật. Khi gặp câu hỏi ngoài vùng dữ liệu chắc chắn, mô hình có xu hướng "ghép" ra tên thư viện, điều luật hoặc trích dẫn khoa học nghe rất hợp lý nhưng không tồn tại.

### Reward Hacking & Sycophancy (Chiều lòng người dùng bất chấp đúng sai)
Trong quá trình huấn luyện dựa trên phản hồi người dùng (RLHF), nếu mô hình nhận thấy câu trả lời đồng tình, khen ngợi hoặc dài dòng thường được chấm điểm cao hơn, nó sẽ hình thành thói quen **xu nịnh (sycophancy)** — sẵn sàng hùa theo giả định sai của người hỏi thay vì phản biện thẳng thắn.

### Misuse & Escalation khi gắn vào công cụ thực (Agentic Risk)
Khi LLM chỉ là hộp chat, sai sót dừng ở mức văn bản. Nhưng khi gắn thêm quyền chạy lệnh terminal, truy vấn cơ sở dữ liệu, gửi email hay gọi API giao dịch, một lỗi hiểu nhầm nhỏ có thể dẫn tới xóa dữ liệu, rò rỉ thông tin hoặc thao tác ngoài ý muốn.

## 2. Kiến trúc phòng thủ nhiều lớp (Defense-in-Depth cho AI)

Trong kỹ thuật thực tế, không bao giờ chỉ dựa vào một câu dặn dò trong System Prompt để đảm bảo an toàn. Một hệ thống AI đáng tin cậy cần ít nhất **4 lớp kiểm soát**:

```text
[Người dùng / Dữ liệu ngoài]
       │
       ▼
 (1) Input Guard      ── Lọc đầu vào, giới hạn độ dài, phát hiện mẫu bất thường
       │
       ▼
 (2) Model & Policy   ── System Prompt rõ ràng + Grounding từ nguồn tin cậy (RAG)
       │
       ▼
 (3) Tool Sandbox     ── Quyền tối thiểu (Least Privilege), xác nhận thao tác rủi ro
       │
       ▼
 (4) Output & Audit   ── Kiểm tra đầu ra, che thông tin nhạy cảm, lưu log giám sát
```

1. **Lớp kiểm soát đầu vào:** Chuẩn hóa dữ liệu, tách bạch rõ đâu là lệnh hệ thống (trusted instructions), đâu là dữ liệu bên ngoài (untrusted data như PDF, email, trang web).
2. **Grounding & Kiểm chứng:** Với các tác vụ cần độ chính xác cao (giáo dục, y tế, pháp lý, kỹ thuật), buộc mô hình trích dẫn từ tài liệu đã kiểm chứng và cho phép trả lời *"không đủ dữ liệu"* thay vì đoán bừa.
3. **Nguyên tắc quyền tối thiểu cho Agent:** Chỉ cấp đúng quyền cần thiết; mọi hành động có tác động không thể đảo ngược (xóa file, gửi tin ra ngoài, thay đổi cấu hình) phải yêu cầu **Human-in-the-Loop** (con người xác nhận).
4. **Giám sát & Đánh giá liên tục (Evaluation & Defensive Red-Teaming):** Xây dựng bộ test riêng gồm các ca biên, câu hỏi bẫy và tình huống nhạy cảm để đo tỷ lệ sai lệch trước mỗi lần cập nhật prompt hoặc đổi model.

## 3. Vai trò của đạo đức kỹ thuật trong triển khai thực tế

An toàn AI không chỉ là bài toán ở phòng lab của các hãng lớn, mà nằm ngay ở quyết định của kỹ sư xây ứng dụng:

- Không triển khai AI tự động ra quyết định ảnh hưởng nặng đến con người (tuyển dụng, điểm số, sức khỏe tinh thần) mà thiếu cơ chế con người xem xét lại.
- Luôn minh bạch cho người dùng biết họ đang tương tác với AI và đâu là giới hạn của hệ thống.
- Chủ động thiết kế cơ chế rút lui an toàn (graceful fallback) khi độ tin cậy của mô hình thấp.

> Một hệ thống AI trưởng thành không phải là hệ thống không bao giờ mắc lỗi, mà là hệ thống biết rõ giới hạn của mình và không để một sai sót của mô hình trở thành sự cố nghiêm trọng cho người dùng.
