const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] ?? character);
}

function renderInline(value: string): string {
  return escapeHtml(value)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
    .replace(/_([^_\n]+)_/g, '<em>$1</em>');
}

/** Render the limited, trusted-author markdown syntax used by timeline stories. */
export function renderMarkdown(md: string): string {
  const normalized = md.trim();

  if (normalized.length === 0) {
    return '';
  }

  return normalized
    .split(/\r?\n[\t ]*\r?\n/)
    .map((paragraph) => `<p>${renderInline(paragraph)}</p>`)
    .join('\n');
}
