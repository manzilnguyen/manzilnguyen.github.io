## Nỗi đau quen thuộc của dân làm video: Thu 10 phút thì phút thứ 9 hàng xóm bật karaoke

Nếu bạn từng tự thu âm lồng tiếng cho video YouTube, TikTok hay bài giảng online, chắc chắn ít nhất một lần rơi vào cảnh: thu gần xong kịch bản mượt như nhung thì ngoài ngõ có tiếng rao bánh mì, tiếng gà gáy, hoặc tiếng xe máy nẹt pô "xé màn đêm". Còn nếu chuyển sang dùng các dịch vụ đọc giọng AI trên cloud? Đọc được vài video là hết hạn mức miễn phí, nạp tiền hàng tháng thì xót ví, mà đôi khi còn ngại gửi kịch bản nội bộ lên máy chủ bên ngoài.

Đó là lúc **CIT Voice Studio** — một dự án mã nguồn mở (giấy phép Apache-2.0, tác giả `Cuongyd196/cit-voice-studio`) — trở thành món "đồ chơi" cực kỳ đáng thử: **biến chính máy tính cá nhân của bạn thành phòng thu lồng tiếng AI chạy 100% offline**.

---

## 1. CIT Voice Studio làm được những gì?

Thay vì nghe giọng đọc đều đều kiểu "chị Google đời đầu", CIT Voice Studio gom sẵn nhiều mô hình giọng nói hiện đại vào một giao diện gọn gàng cho Windows, macOS và Linux:

- **Tiếng Việt tự nhiên chuẩn 3 miền (48 kHz):** Tích hợp mô hình **VieNeu-TTS** với nhiều giọng Nam/Nữ Bắc – Trung – Nam rõ chữ, ngắt nghỉ có nhịp điệu, nghe gần như người thật thu trong phòng kín.
- **Clone giọng nói chỉ từ 3–15 giây âm thanh:** Bạn chỉ cần ghi âm nhanh qua micro hoặc ném vào một file mẫu (`.mp3`, `.wav`, `.m4a`) khoảng 10 giây, công cụ sẽ học màu giọng đó để đọc bất kỳ kịch bản nào bạn gõ.
- **Lồng tiếng video khớp từng giây theo phụ đề `.srt`:** Đây là tính năng cực "đã" cho dân làm nội dung. Chỉ cần nạp file phụ đề `.srt`, phần mềm tự sinh âm thanh căn đúng mốc thời gian từng câu — đỡ hẳn cảnh ngồi cắt ghép từng đoạn nhỏ trong Premiere hay CapCut.
- **Tạo podcast / hội thoại nhiều nhân vật:** Phân vai mỗi nhân vật một giọng riêng, kèm các thẻ điều khiển cảm xúc và nhịp thở như `[cười]` hay `[nghỉ...]` cộng thêm từ điển phát âm riêng để không bị đọc "ngọng" mấy từ tiếng Anh chuyên ngành.
- **Đa ngôn ngữ quốc tế:** Có thể tải thêm gói mở rộng như **Kokoro** (hơn 40 giọng Anh, Nhật, Trung, Pháp, Tây Ban Nha...) hoặc **Supertonic 3** (hơn 30 ngôn ngữ) nếu bạn làm kênh đa quốc gia.
- **Có sẵn Local API cho dân lập trình:** Mở sẵn cổng cục bộ tại `http://127.0.0.1:8001` để bạn cắm thẳng vào script Python, pipeline dựng video tự động hoặc AI Agent của riêng mình.

---

## 2. So nhanh: Cloud TTS trả phí vs. CIT Voice Studio chạy Offline

| Tiêu chí | Dịch vụ Cloud TTS trả phí | CIT Voice Studio (Offline) |
| :--- | :--- | :--- |
| **Chi phí dài hạn** | Tính theo ký tự hoặc gói tháng | **Miễn phí hoàn toàn** (chỉ tốn tiền điện của máy bạn) |
| **Quyền riêng tư** | Kịch bản và mẫu giọng gửi lên máy chủ ngoài | **100% nằm trên máy cá nhân**, ngắt Wi-Fi vẫn chạy |
| **Tiếng Việt 3 miền** | Tùy hãng, nhiều gói miễn phí đọc khá cứng | Sẵn **VieNeu-TTS 48 kHz** tối ưu riêng cho tiếng Việt |
| **Yêu cầu phần cứng** | Chỉ cần trình duyệt và mạng mạnh | Cần máy có RAM ổn (8–16GB+); có GPU NVIDIA sẽ xuất file rất nhanh |
| **Tích hợp tự động** | Cần API Key và quản lý hạn mức | Gọi thẳng Local API `127.0.0.1:8001` không lo hết credit |

---

## 3. Bí kíp để clone giọng mượt như thu studio (tránh nghe như "robot bị cảm")

AI clone giọng rất nhạy với chất lượng file đầu vào — đầu vào rè thì đầu ra cũng "khàn" theo. Khi thử nghiệm, bạn chỉ cần để ý 4 mẹo nhỏ sau:

1. **Độ dài mẫu lý tưởng là 8–15 giây:** Quá ngắn (dưới 3 giây) thì model chưa kịp bắt hết âm sắc; quá dài lại dễ dính tạp âm.
2. **Nói tự nhiên, không nhạc nền:** Đừng cắt giọng từ video đang có nhạc EDM hay tiếng vỗ tay. Thu trong phòng kín, cách micro 15–20 cm là đẹp nhất.
3. **Chấm phẩy rõ ràng trong kịch bản:** Dấu phẩy `,` và dấu chấm `.` chính là "nút thở" của AI. Một câu dài 60 chữ không dấu phẩy thì đến người thật đọc cũng hụt hơi chứ đừng nói AI.
4. **Dùng từ điển phát âm cho từ viết tắt:** Những chữ như `API`, `SQL`, `OpenVINO`, `LLM` hay tên thương hiệu nên khai báo sẵn cách đọc để giọng không bị vấp.

---

## 4. Góc nghiêm túc một chút: Dùng Voice Cloning sao cho văn minh và an toàn?

Công nghệ nhân bản giọng nói siêu tiện khi bạn muốn tạo bản sao giọng của **chính mình** để làm video khi đang đau họng, lồng tiếng bài giảng nhanh, hay dịch video sang tiếng Anh giữ nguyên màu giọng gốc.

Tuy nhiên, nguyên tắc vàng của đạo đức AI rất rõ ràng: **chỉ nhân bản giọng nói của bản thân hoặc của người đã đồng ý rõ ràng**. Tuyệt đối không dùng để giả giọng người khác, trêu đùa quá đà hay mạo danh lừa đảo — công nghệ sinh ra để tiết kiệm thời gian cho việc tử tế, không phải để tự rước rắc rối pháp lý vào người.

---

## 5. Tải ở đâu và bắt đầu như thế nào?

Bạn có thể tìm kho mã nguồn chính thức trên GitHub tại **[Cuongyd196/cit-voice-studio](https://github.com/Cuongyd196/cit-voice-studio)** để xem hướng dẫn cài đặt chi tiết cho Windows / macOS / Linux và tải bản phát hành mới nhất.

Nếu bạn đang kết hợp viết kịch bản bằng LLM rồi lồng tiếng tự động, có thể ghé qua [MaxLLM Hub](maxllm.html) trên trang mình để lấy sẵn các System Prompt viết kịch bản chuẩn cấu trúc, sau đó ném thẳng sang CIT Voice Studio xuất âm thanh — vừa gọn, vừa riêng tư, lại chẳng lo hết credit giữa chừng!
