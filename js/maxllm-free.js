/* ==========================================================================
   MaxLLM — 154 Free Cloud LLM Models & Free-Tier APIs Catalog
   Compact, curated, multi-provider directory (no credit card / free tiers)
   ========================================================================== */

(function () {
  // Compact tuple helper: [providerKey, providerName, url, defaultAccess, models:[name, modalities[], note?]]
  const GROUPS = [
    ["google", "Google AI Studio", "https://aistudio.google.com/", ["Free API", "Web Chat", "No Card"], [
      ["Gemini 2.5 Pro", ["Text", "Vision", "Code", "Reasoning"], "1M context"],
      ["Gemini 2.5 Flash", ["Text", "Vision", "Code", "Reasoning"], "Fast & balanced"],
      ["Gemini 2.5 Flash-Lite", ["Text", "Vision"], "High RPM free tier"],
      ["Gemini 2.0 Flash", ["Text", "Vision", "Audio"], "Multimodal"],
      ["Gemini 2.0 Flash-Lite", ["Text", "Vision"], "Ultra-low latency"],
      ["Gemini 2.0 Flash Thinking", ["Text", "Reasoning"], "Step-by-step"],
      ["Gemma 3 27B IT", ["Text", "Vision"], "Open weights API"],
      ["Gemma 3 12B IT", ["Text", "Vision"], "Balanced open API"],
      ["Gemma 3 4B IT", ["Text", "Vision"], "Lightweight API"],
      ["Gemma 3 1B IT", ["Text"], "Tiny fast model"],
      ["LearnLM 2.0 Flash", ["Text", "Vision"], "Education / tutoring"],
      ["Gemini Embedding Exp", ["Embed"], "Text embeddings"],
      ["Text Embedding 004", ["Embed"], "Free RAG vectors"],
      ["Gemini Live Audio", ["Audio", "Text"], "Real-time voice"]
    ]],
    ["openrouter", "OpenRouter (:free)", "https://openrouter.ai/models?max_price=0", ["Free API", "OpenAI API", "No Card"], [
      ["DeepSeek R1 (:free)", ["Text", "Reasoning", "Code"], "671B MoE"],
      ["DeepSeek V3 (:free)", ["Text", "Code"], "General flagship"],
      ["DeepSeek R1 Distill Llama 70B (:free)", ["Text", "Reasoning"], "Strong logic"],
      ["DeepSeek R1 Distill Qwen 32B (:free)", ["Text", "Reasoning", "Code"], "Fast reasoning"],
      ["DeepSeek R1 Distill Qwen 14B (:free)", ["Text", "Reasoning"], "Compact"],
      ["DeepSeek Prover V2 (:free)", ["Text", "Reasoning"], "Formal math"],
      ["Qwen 3 235B A22B (:free)", ["Text", "Reasoning", "Code"], "Flagship MoE"],
      ["Qwen 3 32B (:free)", ["Text", "Reasoning", "Code"], "Hybrid thinking"],
      ["Qwen 3 30B A3B (:free)", ["Text", "Code"], "Fast MoE"],
      ["Qwen 3 14B (:free)", ["Text", "Code"], "Multilingual"],
      ["Qwen 3 8B (:free)", ["Text"], "Fast & light"],
      ["Qwen 2.5 72B Instruct (:free)", ["Text", "Code"], "Strong Vietnamese"],
      ["Qwen 2.5 Coder 32B (:free)", ["Code", "Text"], "Top open coder"],
      ["Qwen 2.5 VL 72B (:free)", ["Vision", "Text"], "OCR & image QA"],
      ["Qwen 2.5 VL 32B (:free)", ["Vision", "Text"], "Visual analysis"],
      ["Qwen QwQ 32B (:free)", ["Text", "Reasoning"], "Deep reasoning"],
      ["Llama 4 Maverick (:free)", ["Text", "Vision", "Code"], "Meta MoE"],
      ["Llama 4 Scout (:free)", ["Text", "Vision"], "Long context"],
      ["Llama 3.3 70B Instruct (:free)", ["Text", "Code"], "Reliable 70B"],
      ["Llama 3.2 11B Vision (:free)", ["Vision", "Text"], "Image + text"],
      ["Llama 3.2 3B Instruct (:free)", ["Text"], "Edge fast"],
      ["Llama 3.1 8B Instruct (:free)", ["Text"], "Classic 8B"],
      ["Gemma 3 27B (:free)", ["Text", "Vision"], "Google open 27B"],
      ["Gemma 3 12B (:free)", ["Text", "Vision"], "Google open 12B"],
      ["Gemma 3 4B (:free)", ["Text", "Vision"], "Google open 4B"],
      ["Gemma 2 9B (:free)", ["Text"], "Clean prose"],
      ["Mistral Small 3.1 24B (:free)", ["Text", "Vision", "Code"], "128K context"],
      ["Mistral Small 3 24B (:free)", ["Text", "Code"], "Fast European"],
      ["Mistral 7B Instruct (:free)", ["Text"], "Lightweight"],
      ["Mistral Nemo 12B (:free)", ["Text"], "Multilingual"],
      ["Devstral Small (:free)", ["Code", "Text"], "Agentic coding"],
      ["Phi-4 (:free)", ["Text", "Reasoning"], "Microsoft 14B"],
      ["Phi-4 Reasoning (:free)", ["Text", "Reasoning"], "STEM focus"],
      ["Nemotron Ultra 253B (:free)", ["Text", "Reasoning"], "NVIDIA flagship"],
      ["Nemotron Super 49B (:free)", ["Text", "Reasoning"], "NVIDIA balanced"],
      ["Moonlight 16B A3B (:free)", ["Text"], "Moonshot MoE"],
      ["Kimi VL A3B Thinking (:free)", ["Vision", "Reasoning"], "Visual thinking"],
      ["GLM-4 32B (:free)", ["Text", "Code"], "Zhipu bilingual"],
      ["OlympicCoder 32B (:free)", ["Code", "Reasoning"], "Competitive code"],
      ["Sarvam-M (:free)", ["Text", "Reasoning"], "Multilingual"]
    ]],
    ["groq", "Groq Cloud", "https://console.groq.com/", ["Free API", "OpenAI API", "No Card"], [
      ["Llama 3.3 70B Versatile", ["Text", "Code"], "~280 tok/s"],
      ["Llama 3.1 8B Instant", ["Text"], "~750 tok/s"],
      ["Llama 4 Scout 17B 16E", ["Text", "Vision"], "Ultra-fast MoE"],
      ["Llama 4 Maverick 17B 128E", ["Text", "Vision"], "High capacity"],
      ["DeepSeek R1 Distill Llama 70B", ["Text", "Reasoning"], "Fast CoT"],
      ["Qwen QwQ 32B", ["Text", "Reasoning"], "Math & logic"],
      ["Qwen 2.5 32B", ["Text", "Code"], "Multilingual"],
      ["Qwen 2.5 Coder 32B", ["Code", "Text"], "Instant coding"],
      ["Gemma 2 9B IT", ["Text"], "Low latency"],
      ["Llama Guard 4 12B", ["Text"], "Safety classifier"],
      ["Whisper Large v3", ["Audio"], "Speech-to-text"],
      ["Whisper Large v3 Turbo", ["Audio"], "Ultra-fast STT"],
      ["PlayAI Dialog TTS", ["Audio"], "Text-to-speech"],
      ["Compound Beta", ["Text", "Reasoning"], "Web search + code"]
    ]],
    ["github", "GitHub Models", "https://github.com/marketplace/models", ["Free API", "Web Chat", "No Card"], [
      ["OpenAI GPT-4.1", ["Text", "Vision", "Code"], "GitHub token"],
      ["OpenAI GPT-4.1 mini", ["Text", "Vision", "Code"], "Fast prototyping"],
      ["OpenAI GPT-4.1 nano", ["Text", "Code"], "Ultra-cheap/fast"],
      ["OpenAI GPT-4o", ["Text", "Vision", "Code"], "Multimodal"],
      ["OpenAI GPT-4o mini", ["Text", "Vision"], "Higher free RPM"],
      ["OpenAI o3-mini", ["Text", "Reasoning", "Code"], "STEM reasoning"],
      ["OpenAI o4-mini", ["Text", "Vision", "Reasoning"], "Compact o-series"],
      ["DeepSeek-R1", ["Text", "Reasoning"], "GitHub hosted"],
      ["DeepSeek-V3", ["Text", "Code"], "GitHub hosted"],
      ["Meta Llama 4 Scout", ["Text", "Vision"], "Long context"],
      ["Meta Llama 3.3 70B", ["Text", "Code"], "Strong general"],
      ["Mistral Large 24.11", ["Text", "Code"], "128K context"],
      ["Mistral Small 3.1", ["Text", "Vision"], "Fast multimodal"],
      ["Codestral 25.01", ["Code", "Text"], "Code completion"],
      ["Microsoft Phi-4", ["Text", "Reasoning"], "14B STEM"],
      ["Phi-4 Multimodal", ["Text", "Vision", "Audio"], "Tri-modal"],
      ["Cohere Command A", ["Text", "Code"], "Enterprise RAG"],
      ["xAI Grok 3 Mini", ["Text", "Reasoning"], "Playground API"]
    ]],
    ["nvidia", "NVIDIA NIM", "https://build.nvidia.com/", ["Free API", "OpenAI API", "No Card"], [
      ["Llama 3.3 70B Instruct", ["Text", "Code"], "Free trial credits"],
      ["Llama 3.1 405B Instruct", ["Text", "Code"], "405B flagship"],
      ["Llama 3.1 Nemotron 70B", ["Text", "Reasoning"], "NVIDIA aligned"],
      ["Llama 3.3 Nemotron Super 49B", ["Text", "Reasoning"], "Balanced"],
      ["DeepSeek R1 (NIM)", ["Text", "Reasoning"], "Full 671B"],
      ["DeepSeek V3 (NIM)", ["Text", "Code"], "Fast hosted"],
      ["Qwen 2.5 Coder 32B (NIM)", ["Code", "Text"], "Code generation"],
      ["Qwen 2.5 72B (NIM)", ["Text", "Code"], "Multilingual"],
      ["Qwen QwQ 32B (NIM)", ["Text", "Reasoning"], "Reasoning"],
      ["Gemma 3 27B (NIM)", ["Text", "Vision"], "Multimodal"],
      ["Mistral Large 2 (NIM)", ["Text", "Code"], "123B model"],
      ["Codestral 22B (NIM)", ["Code"], "Coding model"],
      ["Phi-4 Mini (NIM)", ["Text"], "Compact fast"],
      ["StarCoder2 15B", ["Code"], "Code completion"],
      ["NV-EmbedQA E5 v5", ["Embed"], "RAG embeddings"],
      ["FLUX.1 Dev (NIM)", ["Image"], "Image generation"]
    ]],
    ["cerebras", "Cerebras", "https://cloud.cerebras.ai/", ["Free API", "OpenAI API", "No Card"], [
      ["Llama 3.3 70B", ["Text", "Code"], "~2,100 tok/s"],
      ["Llama 3.1 8B", ["Text"], "~2,200 tok/s"],
      ["Llama 4 Scout 17B", ["Text"], "Wafer-scale speed"],
      ["Qwen 3 32B", ["Text", "Reasoning", "Code"], "Instant thinking"],
      ["DeepSeek R1 Distill Llama 70B", ["Text", "Reasoning"], "Fast CoT"]
    ]],
    ["sambanova", "SambaNova Cloud", "https://cloud.sambanova.ai/", ["Free API", "OpenAI API", "No Card"], [
      ["DeepSeek-R1 671B", ["Text", "Reasoning"], "RDU accelerated"],
      ["DeepSeek-V3 0324", ["Text", "Code"], "Fast hosted"],
      ["DeepSeek-R1 Distill Llama 70B", ["Text", "Reasoning"], "Low latency"],
      ["Llama 3.3 70B Instruct", ["Text", "Code"], "Fast streaming"],
      ["Llama 3.2 90B Vision", ["Vision", "Text"], "Large VLM"],
      ["Llama 3.2 11B Vision", ["Vision", "Text"], "Fast VLM"],
      ["Qwen 2.5 Coder 32B", ["Code", "Text"], "Coding speed"],
      ["Qwen QwQ 32B", ["Text", "Reasoning"], "Reasoning"],
      ["Whisper Large v3", ["Audio"], "Speech API"]
    ]],
    ["cloudflare", "Cloudflare Workers AI", "https://developers.cloudflare.com/workers-ai/", ["Free API", "No Card"], [
      ["Llama 3.3 70B FP8 Fast", ["Text", "Code"], "10K neurons/day"],
      ["Llama 3.1 8B Fast", ["Text"], "Edge inference"],
      ["Llama 3.2 11B Vision", ["Vision", "Text"], "Edge VLM"],
      ["Qwen 2.5 Coder 32B", ["Code", "Text"], "Edge coding"],
      ["Qwen QwQ 32B", ["Text", "Reasoning"], "Edge reasoning"],
      ["DeepSeek R1 Distill Qwen 32B", ["Text", "Reasoning"], "Edge CoT"],
      ["Gemma 3 12B IT", ["Text", "Vision"], "Multimodal"],
      ["Mistral Small 3.1 24B", ["Text", "Vision"], "Edge 24B"],
      ["BGE-M3 Embedding", ["Embed"], "Multilingual RAG"],
      ["Whisper Large v3 Turbo", ["Audio"], "Edge STT"],
      ["FLUX.1 Schnell", ["Image"], "Fast image gen"]
    ]],
    ["mistral", "Mistral AI", "https://console.mistral.ai/", ["Free API", "Web Chat", "No Card"], [
      ["Mistral Large", ["Text", "Code"], "Experiment tier"],
      ["Mistral Small 3.1", ["Text", "Vision", "Code"], "Fast 24B"],
      ["Codestral", ["Code"], "Dedicated code API"],
      ["Pixtral Large", ["Vision", "Text"], "124B multimodal"],
      ["Pixtral 12B", ["Vision", "Text"], "Compact vision"],
      ["Ministral 8B", ["Text"], "Edge speed"],
      ["Ministral 3B", ["Text"], "Ultra-light"],
      ["Mistral Embed", ["Embed"], "Embeddings"],
      ["Le Chat Web", ["Text", "Vision", "Image"], "Free fast web chat"]
    ]],
    ["deepseek", "DeepSeek", "https://chat.deepseek.com/", ["Web Chat", "No Card"], [
      ["DeepSeek-V3 Chat", ["Text", "Code"], "Free web chat"],
      ["DeepSeek-R1 DeepThink", ["Text", "Reasoning", "Code"], "Free web search"]
    ]],
    ["arena", "LMArena", "https://lmarena.ai/", ["Web Chat", "No Card"], [
      ["Arena Side-by-Side Battle", ["Text", "Code", "Reasoning"], "Compare top models"],
      ["Direct Chat — Claude Frontier", ["Text", "Code"], "Community eval"],
      ["Direct Chat — GPT Frontier", ["Text", "Code"], "Community eval"],
      ["Direct Chat — Gemini Frontier", ["Text", "Vision"], "Community eval"],
      ["Direct Chat — Grok Frontier", ["Text", "Reasoning"], "Community eval"],
      ["Vision Arena", ["Vision", "Text"], "Compare VLMs"],
      ["WebDev Arena", ["Code", "Text"], "Live HTML/UI eval"]
    ]],
    ["huggingface", "Hugging Face", "https://huggingface.co/spaces", ["Free API", "Web Chat", "No Card"], [
      ["HuggingChat (Multi-Model)", ["Text", "Code"], "Open-source chat"],
      ["Inference API — Qwen 2.5", ["Text", "Code"], "Serverless free"],
      ["Inference API — Llama 3.3", ["Text"], "Serverless free"],
      ["Inference API — DeepSeek R1", ["Text", "Reasoning"], "Serverless free"],
      ["SmolVLM Spaces", ["Vision", "Text"], "Lightweight VLM"],
      ["FLUX.1 Schnell Space", ["Image"], "Free image gen"],
      ["Kokoro-82M TTS Space", ["Audio"], "Natural voice"]
    ]],
    ["cohere", "Cohere", "https://dashboard.cohere.com/", ["Free API", "No Card"], [
      ["Command A", ["Text", "Code"], "Trial API key"],
      ["Command R+", ["Text", "Code"], "RAG + citations"],
      ["Command R", ["Text"], "Fast RAG"],
      ["Embed v4 Multilingual", ["Embed"], "100+ languages"],
      ["Rerank 3.5", ["Embed"], "Boost RAG precision"]
    ]],
    ["webchat", "Free Web Chat Hubs", "https://chat.qwen.ai/", ["Web Chat", "No Card"], [
      ["Qwen Chat (Qwen 3 / 2.5 Max)", ["Text", "Vision", "Code", "Image"], "https://chat.qwen.ai/"],
      ["Kimi Chat (Moonshot)", ["Text", "Vision", "Reasoning"], "https://kimi.com/"],
      ["Z.ai Chat (GLM-4.5 / Z1)", ["Text", "Code", "Reasoning"], "https://chat.z.ai/"],
      ["Perplexity Free Search", ["Text", "Reasoning"], "https://www.perplexity.ai/"],
      ["Duck.ai Anonymous Chat", ["Text"], "https://duck.ai/"],
      ["ChatGPT Free Tier", ["Text", "Vision", "Code"], "https://chatgpt.com/"],
      ["Claude.ai Free Tier", ["Text", "Vision", "Code"], "https://claude.ai/"],
      ["Gemini Web Free", ["Text", "Vision", "Code"], "https://gemini.google.com/"],
      ["Microsoft Copilot Free", ["Text", "Vision", "Image"], "https://copilot.microsoft.com/"],
      ["Poe Free Daily Points", ["Text", "Code"], "https://poe.com/"],
      ["Phind Developer Search", ["Code", "Text"], "https://www.phind.com/"],
      ["You.com Research Free", ["Text", "Reasoning"], "https://you.com/"]
    ]]
  ];

  const flat = [];
  const providers = [];

  GROUPS.forEach(([key, name, baseUrl, access, items]) => {
    providers.push({ key, name, count: items.length });
    items.forEach(([model, modalities, note]) => {
      const isDirectUrl = typeof note === "string" && /^https?:\/\//i.test(note);
      flat.push({
        providerKey: key,
        provider: name,
        model,
        url: isDirectUrl ? note : baseUrl,
        modalities,
        access,
        note: isDirectUrl ? "Free web access" : (note || "")
      });
    });
  });

  window.MAXLLM_FREE_PROVIDERS = providers;
  window.MAXLLM_FREE_LLMS = flat;
})();
