## LLM không "đọc chữ" như con người

Khi bạn gõ một câu hỏi vào Claude, GPT, Gemini hay một model chạy cục bộ như Qwen/Llama, mô hình không hề nhìn thấy câu chữ dưới dạng văn bản. Toàn bộ câu đầu vào được chuyển thành **chuỗi số nguyên (token IDs)** rồi đi qua nhiều tầng phép nhân ma trận để dự đoán **xác suất của token tiếp theo**.

Hiểu đúng chuỗi vận hành này giúp bạn giải thích được hầu hết hiện tượng tưởng như "khó hiểu" của LLM: tại sao mô hình đôi khi đếm sai số chữ cái, tại sao ngữ cảnh càng dài càng tốn RAM/VRAM, và tại sao chỉnh `temperature` lại đổi hoàn toàn chất lượng câu trả lời.

## 1. Tokenization & Embeddings

Trước khi đi vào mạng nơ-ron, văn bản được cắt thành các mảnh nhỏ gọi là **token** (thường bằng thuật toán **Byte-Pair Encoding — BPE**):

- Một từ tiếng Anh phổ biến thường chỉ tốn **1 token**.
- Tiếng Việt có dấu nếu bộ từ vựng (vocabulary) của model không tối ưu tốt có thể tốn **1,5 đến 3 token cho mỗi chữ**, làm tăng chi phí API và giảm độ dài ngữ cảnh thực tế.
- Đây cũng là lý do các model đa ngôn ngữ hiện đại (như Qwen 2.5/3, Gemma 3, Gemini) có bộ từ vựng lớn (128K–256K token) giúp xử lý tiếng Việt nhanh và rẻ hơn hẳn đời cũ.

Mỗi token ID sau đó được ánh xạ thành một vector nhiều chiều (**Embedding**) và cộng thêm thông tin vị trí (**RoPE — Rotary Position Embedding**) để mô hình biết từ nào đứng trước, từ nào đứng sau.

## 2. Trái tim của Transformer: Self-Attention

Điểm đột phá giúp kiến trúc **Transformer** vượt xa các mạng tuần tự cũ (RNN/LSTM) là cơ chế **Self-Attention** — cho phép mỗi token trực tiếp "nhìn" và cân trọng số mức độ liên quan với mọi token đứng trước nó:

```text
Attention(Q, K, V) = softmax((Q · K^T) / sqrt(d_k)) · V
```

- **Query (`Q`):** Token hiện tại đang cần tìm thông tin gì?
- **Key (`K`):** Các token trước đó đang mang loại thông tin nào?
- **Value (`V`):** Nội dung thực sự cần trích xuất nếu độ khớp `Q · K^T` cao.

Trong thực tế, LLM dùng **Multi-Head Attention** (nhiều "đầu" chú ý chạy song song): có đầu chuyên bắt quan hệ chủ ngữ – động từ, có đầu theo dõi tên biến trong code, có đầu giữ mạch ý xuyên suốt đoạn văn dài.

## 3. KV Cache: Vì sao ngữ cảnh dài làm phình VRAM?

Khi sinh từng token mới ở chế độ tự hồi quy (autoregressive), thay vì tính lại ma trận `K` và `V` cho toàn bộ lịch sử hội thoại từ đầu, hệ thống lưu lại kết quả đã tính vào **KV Cache**.

- **Lợi ích:** Giảm độ phức tạp sinh mỗi token từ bậc hai xuống tuyến tính, giúp tốc độ trả lời nhanh hơn gấp nhiều lần.
- **Đánh đổi:** Context window càng dài (32K, 128K), KV Cache chiếm bộ nhớ VRAM càng lớn. Đó là lý do các kiến trúc mới dùng **GQA (Grouped-Query Attention)** hoặc **MLA (Multi-Head Latent Attention)** (như trên DeepSeek) để nén KV Cache gọn đi nhiều lần.

## 4. Ba giai đoạn huấn luyện một LLM hiện đại

1. **Pre-training (Tiền huấn luyện):** Học dự đoán token tiếp theo trên hàng nghìn tỷ token văn bản và mã nguồn. Giai đoạn này tạo ra "kho kiến thức" và năng lực suy luận nền, nhưng model chưa biết cách trò chuyện có ích.
2. **SFT (Supervised Fine-Tuning):** Huấn luyện tinh chỉnh trên các cặp hỏi – đáp chuẩn để model biết tuân theo chỉ dẫn, viết code có cấu trúc và trình bày rõ ràng.
3. **Post-training Alignment (RLHF / DPO / RLVR):** Dùng phản hồi của con người hoặc bộ kiểm chứng tự động (như kiểm thử code, kiểm chứng toán học) để căn chỉnh model trả lời trung thực, hữu ích và biết từ chối các yêu cầu gây hại.

## 5. Cơ chế chọn chữ (Sampling & Decoding)

Ở bước cuối, mô hình xuất ra phân phối xác suất cho toàn bộ từ vựng. Các tham số bạn hay chỉnh trong API quyết định cách bốc token:

- **`temperature`:** Càng thấp (`0.0 – 0.2`) model càng chọn phương án an toàn, nhất quán (hợp viết code, trích xuất JSON). Càng cao (`0.7 – 1.0`) câu chữ càng đa dạng hơn nhưng dễ lạc đề.
- **`top_p` (Nucleus Sampling):** Chỉ xét nhóm token có tổng xác suất tích lũy đạt ngưỡng `p` (ví dụ `0.9`), loại bỏ đuôi xác suất nhiễu.

> Nắm chắc 5 mắt xích trên — Tokenization, Self-Attention, KV Cache, Post-training và Sampling — bạn sẽ chủ động tối ưu được cả System Prompt, chi phí API lẫn cấu hình chạy LLM trên máy cá nhân.
