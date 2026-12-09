/* ==========================================================================
   Lightweight Safe Markdown Renderer (Zero Dependencies)
   - Supports headings, fenced code blocks with copy button, blockquotes,
     lists, standalone <figure> images with captions, inline images, links,
     inline formatting, and horizontal rules.
   - Optional options.resolveImageSrc(src) for instant local image previews.
   ========================================================================== */

(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url, allowImageData) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "#";
    if (allowImageData && /^(blob:|data:image\/(png|jpeg|jpg|gif|webp|avif);base64,)/i.test(trimmed)) {
      return trimmed;
    }
    if (/^(https?:|mailto:|#|\/|\.{1,2}\/)/i.test(trimmed)) {
      return trimmed;
    }
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
      return trimmed;
    }
    return "#";
  }

  function resolveImg(src, options) {
    const raw = options && typeof options.resolveImageSrc === "function" ? options.resolveImageSrc(src) : src;
    return sanitizeUrl(raw, true);
  }

  function renderInline(text, options) {
    const codeSpans = [];
    let out = text.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeSpans.length;
      codeSpans.push(`<code>${escapeHtml(code)}</code>`);
      return `\u0000CODE${idx}\u0000`;
    });

    out = escapeHtml(out);

    // Inline images ![alt](src)
    out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => {
      const resolved = resolveImg(src, options);
      return `<img class="md-inline-img" src="${resolved}" alt="${alt}" loading="lazy" />`;
    });

    // Links [text](url)
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const safe = sanitizeUrl(href, false);
      const ext = /^https?:/i.test(safe) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${safe}"${ext}>${label}</a>`;
    });

    // Bold, Italic, Strikethrough
    out = out.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    out = out.replace(/~~([^~]+)~~/g, "<del>$1</del>");

    out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)] || "");
    return out;
  }

  function renderMarkdown(md, options) {
    if (!md) return "";
    const lines = String(md).replace(/\r\n?/g, "\n").split("\n");
    const html = [];

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];

      // Fenced code blocks
      const fenceMatch = line.match(/^```([a-zA-Z0-9_+-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || "text";
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++;
        const rawCode = codeLines.join("\n");
        html.push(
          `<div class="code-block-wrap">` +
            `<div class="code-block-head"><span>${escapeHtml(lang)}</span>` +
            `<button type="button" class="code-copy-btn" data-copy-code="true">Copy</button></div>` +
            `<pre><code>${escapeHtml(rawCode)}</code></pre>` +
          `</div>`
        );
        continue;
      }

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // Standalone image -> semantic <figure> with optional caption
      const figMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
      if (figMatch) {
        const alt = escapeHtml(figMatch[1].trim());
        const src = resolveImg(figMatch[2].trim(), options);
        const cap = alt ? `<figcaption>${alt}</figcaption>` : "";
        html.push(`<figure class="md-figure"><img src="${src}" alt="${alt}" loading="lazy" />${cap}</figure>`);
        i++;
        continue;
      }

      // Horizontal rule
      if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
        html.push("<hr />");
        i++;
        continue;
      }

      // Headings
      const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        html.push(`<h${level}>${renderInline(headingMatch[2].trim(), options)}</h${level}>`);
        i++;
        continue;
      }

      // GFM Pipe Table
      const isTableRow = (l) => /^\s*\|.+\|\s*$/.test(l);
      const isTableSep = (l) => /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(l);
      if (isTableRow(line) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const parseCells = (row) =>
          row
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => renderInline(c.trim(), options));
        const headers = parseCells(line);
        i += 2;
        const bodyRows = [];
        while (i < lines.length && isTableRow(lines[i])) {
          bodyRows.push(parseCells(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`;
        const tbody = `<tbody>${bodyRows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>`;
        html.push(`<div class="md-table-wrap"><table>${thead}${tbody}</table></div>`);
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        html.push(`<blockquote><p>${quoteLines.map((l) => renderInline(l, options)).join("<br />")}</p></blockquote>`);
        continue;
      }

      // Unordered list
      if (/^\s*[-*+]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*[-*+]\s+/, ""), options)}</li>`);
          i++;
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*\d+\.\s+/, ""), options)}</li>`);
          i++;
        }
        html.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^```/.test(lines[i]) &&
        !/^#{1,4}\s+/.test(lines[i]) &&
        !/^>\s?/.test(lines[i]) &&
        !/^\s*[-*+]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(lines[i]) &&
        !/^!\[([^\]]*)\]\(([^)\s]+)\)$/.test(lines[i].trim()) &&
        !(isTableRow(lines[i]) && i + 1 < lines.length && isTableSep(lines[i + 1]))
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }
      html.push(`<p>${renderInline(paraLines.join(" "), options)}</p>`);
    }

    return html.join("\n");
  }

  window.MarkdownRenderer = {
    render: renderMarkdown,
    escapeHtml: escapeHtml,
    sanitizeUrl: sanitizeUrl
  };
})();
