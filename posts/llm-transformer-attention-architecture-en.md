## LLMs Don't Read Text Like Humans Do

When you type a prompt into Claude, GPT, Gemini, or a local Qwen/Llama model, the neural network never sees raw characters. Your input is broken into **integer token IDs** and passed through stacked matrix multiplications to predict a **probability distribution over the next token**.

Understanding this pipeline explains nearly every practical quirk of LLMs: why models stumble on letter-counting puzzles, why long contexts rapidly consume VRAM, and how `temperature` reshapes generation quality.

## 1. Tokenization & Embeddings

Before entering the network, text is segmented into sub-word pieces via **Byte-Pair Encoding (BPE)**:

- Common English words usually map to **1 token**.
- Morphologically rich or diacritic-heavy languages (like Vietnamese) can cost **1.5–3 tokens per word** if the vocabulary is English-biased, inflating latency and API spend.
- Modern multilingual models (Qwen 2.5/3, Gemma 3, Gemini) expand vocabularies to 128K–256K tokens, dramatically improving non-English efficiency.

Each token ID maps to a dense vector (**Embedding**) augmented with positional information (**RoPE — Rotary Position Embedding**) so the model tracks word order.

## 2. The Core of Transformers: Self-Attention

**Self-Attention** lets every token attend directly to all preceding tokens in parallel, weighting relevance dynamically:

```text
Attention(Q, K, V) = softmax((Q · K^T) / sqrt(d_k)) · V
```

- **Query (`Q`):** What information is the current token looking for?
- **Key (`K`):** What information does each prior token advertise?
- **Value (`V`):** The actual representation pulled forward when `Q · K^T` scores high.

Production LLMs run **Multi-Head Attention** in parallel so different heads track syntax, variable bindings in code, and long-range discourse simultaneously.

## 3. KV Cache: Why Long Contexts Eat VRAM

During autoregressive decoding, recomputing `K` and `V` for the entire conversation at every new token would scale quadratically. Instead, engines store prior keys and values in a **KV Cache**.

- **Win:** Linear per-token decoding speed.
- **Trade-off:** At 32K–128K context lengths, the KV Cache becomes a major VRAM consumer — which is why modern architectures adopt **GQA (Grouped-Query Attention)** or **MLA (Multi-Head Latent Attention)** to compress cached states.

## 4. Three Training Stages of Modern LLMs

1. **Pre-training:** Next-token prediction across trillions of web, book, and code tokens builds broad knowledge and reasoning priors.
2. **SFT (Supervised Fine-Tuning):** Curated instruction-response pairs teach conversational formatting and task following.
3. **Post-training Alignment (RLHF / DPO / RLVR):** Human preference feedback and automated verifiers (code tests, math proofs) steer models to be accurate, helpful, and safe.

## 5. Decoding & Sampling Controls

- **`temperature`:** Lower values (`0.0–0.2`) favor deterministic, high-probability tokens (best for code and JSON extraction); higher values (`0.7–1.0`) widen creative variation.
- **`top_p` (Nucleus Sampling):** Samples only from the smallest token set whose cumulative probability reaches `p` (e.g., `0.9`), trimming noisy tail tokens.

> Mastering Tokenization, Attention, KV Cache, Post-training, and Sampling lets you engineer sharper prompts, lower API bills, and tune local models with confidence.
