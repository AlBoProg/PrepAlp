/**
 * Builds FAQPage entries from a guide's Markdown body:
 * every `## Heading?` (a heading ending with a question mark) becomes a question,
 * and the text that follows it, up to the next heading, becomes the answer.
 */
export interface QA { q: string; a: string }

const stripMd = (s: string) =>
  s
    .replace(/<[^>]+>/g, ' ') // MDX / HTML tags
    .replace(/\{[^}]*\}/g, ' ') // MDX expressions
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links -> text
    .replace(/[*_`>#]/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();

export function extractFaq(body: string, maxChars = 600): QA[] {
  const lines = body.split('\n');
  const out: QA[] = [];
  let q: string | null = null;
  let buf: string[] = [];
  const flush = () => {
    if (q) {
      const text = stripMd(buf.filter((l) => !/^\s*(import|export)\s/.test(l)).join('\n'));
      if (text) out.push({ q, a: text.length > maxChars ? text.slice(0, maxChars).replace(/\s\S*$/, '') + ' …' : text });
    }
    q = null;
    buf = [];
  };
  for (const line of lines) {
    const h = line.match(/^#{2,3}\s+(.+?)\s*$/);
    if (h) {
      flush();
      if (/\?\s*$/.test(h[1])) q = stripMd(h[1]);
      continue;
    }
    if (q) buf.push(line);
  }
  flush();
  return out;
}
