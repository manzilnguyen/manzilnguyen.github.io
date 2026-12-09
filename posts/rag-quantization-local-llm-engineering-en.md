## Solving the Two Biggest Practical LLM Bottlenecks

Deploying LLMs in real software or on consumer hardware comes down to two core engineering challenges:

1. **Keeping answers accurate, current, and grounded in your own data** → **RAG (Retrieval-Augmented Generation)**.
2. **Running multi-billion parameter models smoothly on everyday RAM/VRAM** → **Quantization** (GGUF / INT4 / OpenVINO).

## 1. Production RAG Beyond Naive Chunking

Splitting text blindly every 500 characters and grabbing top-3 vector matches often breaks tables and misses exact error codes. A resilient RAG pipeline stacks four stages:

```text
[PDF / Markdown / DB]
         │
         ▼
 (1) Semantic Chunking ── Split by headings/sections; preserve tables & code
         │
         ▼
 (2) Hybrid Retrieval  ── Combine Keyword (BM25) + Dense Vector Embeddings (RRF)
         │
         ▼
 (3) Reranking         ── Cross-Encoder re-scores top 20 -> keeps top 4 best chunks
         │
         ▼
 (4) Grounded Prompt   ── Require answers anchored in retrieved chunks + citations
```

- **Why Hybrid Search matters:** Dense embeddings capture meaning, while BM25 catches exact symbols, IDs, and error strings (`SEC_E_UNTRUSTED_ROOT`, `YOLOv8`). Combining both via **Reciprocal Rank Fusion (RRF)** dramatically improves recall.
- **Reranking is the highest-ROI upgrade:** A lightweight cross-encoder reranker (BGE-Reranker, Cohere Rerank) sharpens precision before the generator ever sees the context.
- **Measure retrieval and generation separately:** Track **Retrieval Recall** independently from **Answer Faithfulness**.

## 2. Quantization: Shrinking Models ~4x With Minimal Loss

Full **FP16/BF16** weights consume 2 bytes per parameter. For a 7B model:

- **FP16 (16-bit):** `~14 GB` before KV Cache — out of reach for most 8–12GB GPUs.
- **Q8_0 (8-bit):** `~7.5 GB` — virtually indistinguishable from FP16.
- **Q4_K_M (4-bit GGUF):** `~4.5–4.9 GB` — roughly 3–4x smaller while preserving ~95–98% of original capability, running smoothly on standard 8–16GB laptops.

### Practical Sizing Rules
- Start with **`Q4_K_M`** for local laptops — a **14B model at Q4** generally outperforms a **7B model at FP16** at a similar memory budget.
- For **Edge Computer Vision** (e.g., YOLOv8 on CPU), exporting to **OpenVINO FP16/INT8** taps CPU SIMD/VNNI instructions for 2–4x faster inference than raw PyTorch.

> Pairing disciplined RAG with smart quantization lets solo engineers and small teams build fast, grounded, private AI systems without runaway cloud bills.
