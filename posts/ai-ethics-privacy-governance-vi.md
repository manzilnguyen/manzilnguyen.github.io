## Đạo đức AI không phải khái niệm trừu tượng trên giấy

Khi xây dựng các ứng dụng AI đụng trực tiếp đến con người — như hỗ trợ học tập, phân tích cảm xúc tâm lý, giám sát camera hay tự động hóa dữ liệu — các câu hỏi về **đạo đức AI (AI Ethics)** và **quyền riêng tư (Data Privacy)** xuất hiện ngay trong từng quyết định kỹ thuật hằng ngày: *Ta có nên lưu dữ liệu này không? Mô hình có đang thiên lệch không? Người dùng có biết dữ liệu của họ đi đâu không?*

## 1. Thiên lệch thuật toán (Algorithmic Bias) bắt nguồn từ đâu?

AI không "tự nghĩ ra" định kiến — nó khuếch đại chính sự mất cân đối trong dữ liệu huấn luyện và mục tiêu tối ưu:

- **Dữ liệu thiếu đại diện:** Một mô hình nhận diện khuôn mặt hoặc giọng nói chỉ huấn luyện nhiều trên dữ liệu tiếng Anh/phương Tây sẽ giảm mạnh độ chính xác với giọng vùng miền hoặc điều kiện ánh sáng khác biệt.
- **Nhãn gán mang tính chủ quan:** Trong các bài toán nhạy cảm như phân loại cảm xúc hay đánh giá hành vi, hai người gán nhãn khác nhau có thể cho hai nhãn trái ngược cho cùng một đoạn văn.

**Cách kỹ sư xử lý thực tế:** Kiểm thử mô hình theo từng nhóm con (**slice-based evaluation**), đa dạng hóa tập kiểm thử và không dùng đầu ra xác suất của AI làm phán quyết cuối cùng trong các tình huống ảnh hưởng lớn tới con người.

## 2. Quyền riêng tư ngay từ thiết kế (Privacy by Design)

Trong kỷ nguyên gọi Cloud LLM API dễ như gọi một hàm thư viện, sai lầm phổ biến nhất là gửi toàn bộ dữ liệu gốc của người dùng (họ tên, số điện thoại, hồ sơ học tập, tâm sự cá nhân, ảnh camera trong nhà) thẳng lên máy chủ bên ngoài mà không lọc.

Bốn nguyên tắc bảo vệ dữ liệu nên áp dụng mặc định:

1. **Tối thiểu hóa dữ liệu (Data Minimization):** Chỉ thu thập và lưu đúng trường bắt buộc cho chức năng hoạt động. Dữ liệu không lưu thì không bao giờ bị rò rỉ.
2. **Ẩn danh / Che PII trước khi gọi Cloud API:** Tách bỏ tên thật, email, số giấy tờ, địa chỉ IP trước khi gửi nội dung phân tích lên API bên thứ ba.
3. **Ưu tiên xử lý cục bộ (On-Device / Local AI) khi có thể:** Với dữ liệu cực kỳ nhạy cảm (tài liệu nội bộ, camera riêng tư, ghi chép cá nhân), chạy model cục bộ qua **Ollama / OpenVINO / llama.cpp** giúp dữ liệu không bao giờ rời khỏi thiết bị.
4. **Minh bạch với người dùng:** Ghi rõ trong Chính sách bảo mật dữ liệu nào được lưu cục bộ, dữ liệu nào gửi sang nhà cung cấp thứ ba, và cho người dùng quyền xóa dữ liệu của họ dễ dàng.

## 3. Tính minh bạch và giới hạn trách nhiệm

Một sản phẩm AI có đạo đức luôn rõ ràng về 3 điểm:

- **Nói rõ khi nào nội dung do AI tạo ra** — không giả mạo chuyên gia y tế, bác sĩ tâm lý hay tư vấn pháp lý.
- **Hiển thị mức độ không chắc chắn:** Khi AI không đủ thông tin hoặc tình huống vượt quá phạm vi an toàn, hệ thống nên thừa nhận giới hạn và hướng dẫn người dùng tìm đến con người có chuyên môn.
- **Con người chịu trách nhiệm cuối cùng (Accountability):** AI là công cụ hỗ trợ ra quyết định; trách nhiệm về lỗi hệ thống, rò rỉ dữ liệu hay tác động sai lệch vẫn thuộc về đội ngũ thiết kế và vận hành.

## Checklist Đạo đức & Quyền riêng tư trước khi phát hành sản phẩm AI

- [ ] Đã kiểm tra và loại bỏ thông tin định danh cá nhân (PII) thừa trước khi gửi lên Cloud API.
- [ ] Có cơ chế để người dùng xem, kiểm soát hoặc xóa dữ liệu của mình.
- [ ] Đã test mô hình trên các tình huống nhạy cảm và đặt ranh giới từ chối / chuyển tiếp rõ ràng.
- [ ] Không tự động hóa hoàn toàn các quyết định rủi ro cao mà thiếu bước con người duyệt lại.

> Công nghệ AI chỉ tạo được niềm tin lâu dài khi người dùng biết chắc dữ liệu của họ được tôn trọng và hệ thống được thiết kế để bảo vệ họ chứ không phải khai thác họ.
