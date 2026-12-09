## Why LLM Applications Introduce New Security Risks

Traditional web security relies on a clean boundary between **code** and **data** (for example, parameterized SQL queries). In LLM applications, **trusted system instructions and untrusted user or retrieved data share the exact same text channel**. The **OWASP Top 10 for LLM Applications** catalogs the resulting threats.

## 1. Direct & Indirect Prompt Injection

- **Direct:** A user attempts to override application instructions in chat input.
- **Indirect (critical risk for Agents & RAG):** Malicious instructions hidden inside an external webpage, PDF, or email trick the model into misusing connected tools while summarizing the document.

### Practical Defenses
- **Enforce authorization outside the LLM:** Never rely on prompt rules to prevent cross-tenant data access. Enforce permissions rigidly in backend code and database queries.
- **Isolate untrusted content:** Clearly delimit external data and never treat retrieved text as executable instructions.

## 2. Improper Output Handling

Passing raw LLM text directly into `innerHTML`, SQL statements, or shell commands opens classic **XSS, SQL Injection, and Command Injection** vulnerabilities.

```javascript
// UNSAFE: Injecting raw model output into the DOM
// container.innerHTML = llmResponse;

// SAFE: Escape HTML or render strictly via textContent / sanitized Markdown
function safeRenderText(container, llmResponse) {
  container.textContent = llmResponse;
}
```

Golden rule: **Treat every LLM output as untrusted input.**

## 3. Sensitive Information Disclosure

Common leak vectors include:
1. Sending raw PII, API keys, or confidential files to external Cloud APIs without redaction or retention review.
2. **Broken Access Control in RAG:** Indexing all company documents in one shared Vector DB without per-user permission filtering at retrieval time.
3. Fine-tuning on uncleaned private logs.

## 4. Excessive Agency in AI Agents

When wiring Function Calling / MCP tools:
- Expose the **minimum set of tools** needed (never give a read-only helper arbitrary write/delete or raw SQL execution).
- Validate every tool argument strictly in backend code (schema checks, path/domain allowlists).
- Require explicit user confirmation before destructive or external side effects.

## Pre-Release LLM Security Checklist

- [ ] API keys reside strictly on backend servers, never bundled into client JS.
- [ ] RAG retrieval filters documents by authenticated `user_id` / `role` before prompt assembly.
- [ ] All model output is sanitized/escaped before HTML or Markdown rendering.
- [ ] Tools enforce strict schema validation, rate limits, and audit logging.

> Real LLM security doesn't come from magical prompt wording — it comes from disciplined software engineering around the model.
