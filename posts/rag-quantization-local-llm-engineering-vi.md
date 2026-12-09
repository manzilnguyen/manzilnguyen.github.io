## Hai nút thắt lớn nhất khi ứng dụng LLM thực tế

Khi đưa LLM vào phần mềm thực tế hoặc chạy trực tiếp trên máy tính cá nhân, lập trình viên thường vấp phải hai bài toán:

1. **Làm sao để AI trả lời đúng kiến thức nội bộ, cập nhật mới nhất và hạn chế bịa thông tin?** → Giải pháp là **RAG (Retrieval-Augmented Generation)**.
2. **Làm sao chạy được mô hình hàng tỷ tham số trên laptop/PC phổ thông mà không tốn cả trăm GB VRAM?** → Giải pháp là **Quantization (Lượng tử hóa)** và tối ưu runtime (GGUF, llama.cpp, OpenVINO).

## 1. Kiến trúc RAG chuẩn — Đừng chỉ cắt văn bản rồi tìm vector đơn thuần

Nhiều hệ thống RAG làm sơ sài (cắt mỗi đoạn 500 ký tự cố định, nhúng vào Vector DB rồi ném top-3 vào prompt) thường truy xuất sai đoạn hoặc cắt đứt mất ý giữa bảng biểu. Một pipeline RAG đáng tin cậy nên có 4 bước rõ ràng:

```text
[Tài liệu PDF/MD/DB]
      │
      ▼
 (1) Semantic Chunking ── Cắt theo tiêu đề, đoạn văn, giữ nguyên bảng/code + overlap nhẹ
      │
      ▼
 (2) Hybrid Retrieval  ── Kết hợp Tìm từ khóa (BM25) + Tìm ngữ nghĩa (Embedding Vector)
      │
      ▼
 (3) Reranking         ── Cross-Encoder chấm điểm lại top 20 -> chọn top 4 sát nhất
      │
      ▼
 (4) Grounded Prompt   ── Bắt buộc trả lời dựa trên đoạn trích + kèm nguồn trích dẫn
```

- **Vì sao cần Hybrid Search?** Tìm vector mạnh về đồng nghĩa/ngữ cảnh, nhưng hay trượt với mã lỗi cụ thể, tên hàm, mã sản phẩm (`SEC_E_UNTRUSTED_ROOT`, `YOLOv8`). Kết hợp **BM25 + Dense Vector** bằng **Reciprocal Rank Fusion (RRF)** khắc phục triệt để điểm yếu này.
- **Reranker là nâng cấp đáng giá nhất:** Chạy thêm một Cross-Encoder nhẹ (như BGE-Reranker hoặc Cohere Rerank) giúp đẩy độ chính xác đoạn trích tăng vọt trước khi đưa cho LLM đọc.
- **Đánh giá riêng 2 khâu:** Luôn đo **Retrieval Recall** (có tìm đúng đoạn chứa đáp án không?) tách biệt với **Generation Faithfulness** (LLM có bám sát đoạn tìm được hay lại tự bịa thêm?).

## 2. Lượng tử hóa (Quantization): Bí quyết thu nhỏ model 4 lần

Trọng số gốc của một mô hình LLM thường lưu ở định dạng số thực **FP16 / BF16** (2 byte cho mỗi tham số). Với model 7 tỷ tham số (7B):

- **FP16 (16-bit):** `7B × 2 bytes ≈ 14 GB` (chưa tính KV Cache — hầu hết GPU 8GB/12GB không tải nổi).
- **INT8 / Q8_0 (8-bit):** `~7.5 GB` — gần như không mất chất lượng so với bản gốc.
- **INT4 / Q4_K_M (4-bit GGUF):** `~4.5 – 4.9 GB` — giảm dung lượng ~3–4 lần, chạy mượt ngay trên laptop 8–16GB RAM hoặc GPU 6–8GB VRAM trong khi chất lượng vẫn giữ lại khoảng 95–98% bản gốc.

### Cách chọn mức lượng tử thực tế
- **Ưu tiên `Q4_K_M` (4-bit)** làm mặc định cho hầu hết laptop/PC vì cân bằng tốt nhất giữa tốc độ, RAM và độ chính xác.
- Nếu dư RAM/VRAM và cần viết code hoặc suy luận chặt, nâng lên **`Q6_K` hoặc `Q8_0`** (hoặc nhảy lên model lớn hơn ở mức `Q4_K_M` — ví dụ model **14B ở Q4** thường thông minh hơn đáng kể so với **7B ở FP16** dù tốn VRAM gần bằng nhau!).
- Với bài toán **Computer Vision / Edge (như YOLOv8 trên CPU)**, chuyển đổi sang **OpenVINO FP16/INT8** giúp tận dụng tập lệnh vector hóa CPU (AVX2/AVX-512/VNNI), thường tăng tốc suy luận từ 2 đến 4 lần so với PyTorch gốc.

> Kết hợp **RAG chuẩn** (giữ dữ liệu chính xác và cập nhật) với **Quantization hợp lý** (chạy nhẹ, nhanh, bảo mật cục bộ) là nền tảng thực tế nhất để cá nhân và nhóm nhỏ tự chủ hoàn toàn công nghệ AI mà không phụ thuộc chi phí cloud đắt đỏ.
