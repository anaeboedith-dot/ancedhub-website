// A small, safe Markdown renderer for articles and case studies written in the admin.
// Supports: ## and ### headings, paragraphs, - and 1. lists, > quotes, **bold**, *italic*,
// [links](https://...), and :::callout blocks closed by :::. All HTML is escaped.

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function inline(text: string): string {
  let out = esc(text);
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, (_m, label: string, href: string) => {
    const external = href.startsWith("http");
    return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
  return out;
}

function blocks(md: string): string {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) { i++; continue; }

    if (t.startsWith(":::callout")) {
      const inner: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") inner.push(lines[i++]);
      i++;
      html.push(`<div class="callout">${blocks(inner.join("\n"))}</div>`);
      continue;
    }
    if (t.startsWith("### ")) { html.push(`<h3>${inline(t.slice(4))}</h3>`); i++; continue; }
    if (t.startsWith("## ")) { html.push(`<h2>${inline(t.slice(3))}</h2>`); i++; continue; }
    if (/^[-*] /.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) items.push(`<li>${inline(lines[i++].trim().slice(2))}</li>`);
      html.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    if (/^\d+\. /.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i].trim())) items.push(`<li>${inline(lines[i++].trim().replace(/^\d+\. /, ""))}</li>`);
      html.push(`<ol>${items.join("")}</ol>`);
      continue;
    }
    if (t.startsWith("> ")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) q.push(lines[i++].trim().slice(2));
      html.push(`<blockquote><p>${inline(q.join(" "))}</p></blockquote>`);
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |[-*] |\d+\. |> |:::)/.test(lines[i].trim())) para.push(lines[i++].trim());
    html.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return html.join("\n");
}

export function renderMarkdown(md: string): string {
  return blocks(md || "");
}

export function slugify(s: string): string {
  return s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}
