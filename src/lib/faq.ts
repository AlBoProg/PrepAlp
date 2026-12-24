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

/** Cuts a long answer after its last full sentence. */
const shorten = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = Math.max(...['. ', '! ', '? ', '» '].map((s) => cut.lastIndexOf(s)));
  return end > max * 0.5 ? cut.slice(0, end + 1) : cut.replace(/\s\S*$/, '') + ' …';
};

export function extractFaq(body: string, maxChars = 600): QA[] {
  // A SafetyBox stands on its own: it is not part of the answer above it.
  const lines = body.replace(/<SafetyBox[\s\S]*?<\/SafetyBox>/g, '').split('\n');
  const out: QA[] = [];
  let q: string | null = null;
  let buf: string[] = [];
  const flush = () => {
    if (q) {
      const text = stripMd(buf.filter((l) => !/^\s*(import|export)\s/.test(l)).join('\n'));
      if (text) out.push({ q, a: shorten(text, maxChars) });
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
    // A horizontal rule ends the answer (closing note about our method).
    if (/^---\s*$/.test(line)) {
      flush();
      continue;
    }
    // Table rows make no sense as plain text.
    if (q && !/^\s*\|/.test(line)) buf.push(line);
  }
  flush();
  return out;
}
