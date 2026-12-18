## Vì sao mình làm MaxLLM Hub?

Nếu bạn thường xuyên làm việc với AI — từ lập trình, nghiên cứu, viết tài liệu cho tới học tập — chắc hẳn bạn từng rơi vào cảnh mở cả chục tab trình duyệt chỉ để tìm lại một câu prompt viết gọn, tra xem hãng nào đang có gói API miễn phí không cần thẻ tín dụng, rồi lại lục lệnh `ollama run` xem máy RAM 8GB hay 16GB chạy nổi model nào.

**MaxLLM Hub** (`manzilnguyen.github.io/maxllm.html`) được mình xây dựng để gom toàn bộ những thứ dùng hằng ngày đó về **một trang duy nhất**: tải siêu nhanh, không quảng cáo rối mắt, không bắt đăng ký tài khoản, hỗ trợ **song ngữ Việt / Anh** và chế độ **Sáng / Tối** mượt mà trên cả máy tính lẫn điện thoại.

- **Mở công cụ ngay:** **[Truy cập MaxLLM Hub](maxllm.html)**

---

## 1. Bên trong MaxLLM Hub có gì? (301 tài nguyên chọn lọc)

![Tổng quan 4 trụ cột tài nguyên trong MaxLLM Hub: 60 System Prompt tiếng Anh, 169 LLM Cloud miễn phí, 72 Model/App Offline và Hướng dẫn A–Z](posts/images/maxllm-hub-guide/architecture-vi.svg)

| Tab trong MaxLLM Hub | Số lượng | Nội dung cốt lõi |
| :--- | :--- | :--- |
| **[Thư viện Prompt](maxllm.html#prompts)** | **60 mục** | System Prompt chuẩn tiếng Anh cấu trúc XML (`<workflow>`, `<rules>`) chia theo 10 lĩnh vực |
| **[LLM Cloud miễn phí](maxllm.html#free-llms)** | **169 mục** | Danh bạ model miễn phí từ 14 nhà cung cấp uy tín, lọc theo *Code, Reasoning, Vision, Audio, Image, Embed* |
| **[Offline Models & Apps](maxllm.html#local-models)** | **72 mục** | 20 phần mềm chạy AI cục bộ + 52 open-weight model chính chủ lọc theo mức RAM `8GB / 16GB / 32GB+` |
| **[Hướng dẫn & Agents](maxllm.html#guide)** | **6 phần** | Cẩm nang từ A–Z, bảng chọn cấu hình RAM/VRAM, xử lý lỗi và mẫu kết nối IDE / Coding Agent |

---

## 2. Điểm khác biệt của từng khu vực

### 2.1. 60 System Prompt chuẩn tiếng Anh — Chat tiếng Việt vẫn mượt
Thay vì sưu tầm những câu prompt dài dòng kiểu sao chép trên mạng xã hội, toàn bộ 60 System Prompt trên **MaxLLM Hub** đều được viết bằng **tiếng Anh chuẩn kỹ thuật** với các thẻ cấu trúc rõ ràng (`<role>`, `<workflow>`, `<rules>`) cho 10 mảng thực tế: lập trình, review kiến trúc, an toàn thông tin, AI/ML, phân tích dữ liệu, viết nội dung, học tập...

Điều hay là mọi prompt đều kèm sẵn chỉ thị *trả lời theo đúng ngôn ngữ người dùng nhập* — nghĩa là bạn cứ copy bản tiếng Anh dán vào ChatGPT, Claude, Gemini hay DeepSeek rồi hỏi bằng **tiếng Việt**, AI vừa bám luật chính xác hơn, tiết kiệm token hơn, vừa phản hồi tiếng Việt tự nhiên.

### 2.2. 169 LLM Cloud miễn phí — Lọc đúng việc trong 3 giây
Tab **[LLM Cloud miễn phí](maxllm.html#free-llms)** phân tách rõ **14 nhà cung cấp** (Google AI Studio, Groq, OpenRouter `:free`, GitHub Models, Cerebras, SambaNova, Cloudflare Workers AI, Hugging Face, Mistral, DeepSeek, Qwen...) và gắn nhãn rõ đâu là **Web Chat** (mở trình duyệt dùng ngay), đâu là **API** (cắm vào code/IDE). Bạn có thể bấm bộ lọc năng lực (`Code`, `Reasoning`, `Vision`, `Audio`...) để tìm đúng model mình cần mà không phải dò từng trang pricing.

### 2.3. 72 Model & Phần mềm chạy AI 100% Offline
Với các bài toán cần **giữ kín dữ liệu cá nhân hoặc mã nguồn nội bộ**, chạy AI ngay trên máy cá nhân là lựa chọn bền vững nhất. Tab **[Offline Models & Apps](maxllm.html#local-models)** chia sẵn 2 nhóm:
- **20 phần mềm cục bộ phổ biến:** Ollama, LM Studio, Open WebUI, AnythingLLM, Jan, GPT4All, Cherry Studio, llama.cpp...
- **52 model open-weight chính chủ:** Lọc sẵn theo đúng dung lượng RAM/VRAM máy bạn (`8GB`, `16GB`, `24–32GB`, `64GB+`) kèm nút **Copy 1 bấm** lệnh `ollama run ...` dùng ngay trên PowerShell / Terminal.

### 2.4. Bộ Hướng dẫn A–Z & Cấu hình Coding Agent sẵn sàng copy
Ngay trong từng tab đều có hộp **Hướng dẫn nhanh**, và tab thứ 4 **[Hướng dẫn & Agents](maxllm.html#guide)** tổng hợp trọn bộ 6 phần: nơi dán System Prompt trên từng nền tảng, 4 bước lấy API miễn phí an toàn với `.env`, bảng chọn model theo RAM/VRAM, cách khắc phục lỗi thường gặp (như chuyển kho lưu model Ollama khỏi ổ C bằng `OLLAMA_MODELS`), cùng 6 đoạn cấu hình copy 1 bấm cho **VS Code Continue.dev**, **Cline / Roo Code**, **Python OpenAI SDK**, **Ollama Modelfile** và **Open WebUI**.

---

## 3. Ba kịch bản dùng MaxLLM Hub hiệu quả nhất mỗi ngày

1. **Cần trợ lý review code / sửa tài liệu trong 30 giây:** Vào **[Thư viện Prompt](maxllm.html#prompts)** → chọn đúng vai trò → bấm *Copy Prompt* → dán vào đầu cuộc trò chuyện ChatGPT / Claude / Gemini rồi nhập yêu cầu tiếng Việt.
2. **Sinh viên / lập trình viên cần API miễn phí làm đồ án:** Vào **[LLM Cloud miễn phí](maxllm.html#free-llms)** → chọn **Google AI Studio**, **Groq** hoặc **OpenRouter (`:free`)** → lấy API Key không cần thẻ → copy đoạn mẫu OpenAI SDK tại **[Hướng dẫn & Agents](maxllm.html#guide)**.
3. **Muốn AI chạy riêng tư, không sợ mất mạng trên laptop 8GB–16GB:** Vào **[Offline Models & Apps](maxllm.html#local-models)** → cài **LM Studio** (bấm chuột) hoặc **Ollama** (dòng lệnh) → lọc đúng mức RAM của máy và copy lệnh chạy `gemma3:4b` hoặc `qwen2.5-coder:7b`.

---

## 4. Trải nghiệm ngay & đóng góp ý tưởng

Toàn bộ **MaxLLM Hub** được duy trì miễn phí ngay trên hệ sinh thái **manzilnguyen.github.io** và sẽ tiếp tục cập nhật khi có thêm model mở chất lượng cao hoặc nhà cung cấp free-tier mới.

- **Mở ngay:** **[MaxLLM Hub — manzilnguyen.github.io/maxllm.html](maxllm.html)**

Nếu bạn muốn mình bổ sung thêm nhóm prompt chuyên ngành nào hoặc công cụ AI cục bộ nào hay ho, cứ nhắn qua mục **Liên hệ** ở trang chủ nhé!
