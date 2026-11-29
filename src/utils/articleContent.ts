export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ReadingStats {
  wordCount: number;
  minutes: number;
}

/**
 * Strip common inline Markdown syntax so headings read cleanly in TOC and anchor slugs.
 */
export function stripInlineMarkdown(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+#+\s*$/, '')
    .trim();
}

/**
 * Turn heading text into a stable, URL-friendly anchor id preserving CJK and Latin characters.
 */
export function slugifyHeading(text: string): string {
  const cleaned = stripInlineMarkdown(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  return cleaned || 'section';
}

/**
 * Create a stateful slugger per render so duplicate headings get deterministic suffixes (-2, -3).
 */
export function createHeadingSlugger(): (text: string) => string {
  const counts = new Map<string, number>();

  return (text: string) => {
    const base = slugifyHeading(text);
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    return seen === 0 ? base : `${base}-${seen + 1}`;
  };
}

/**
 * Extract level-2 and level-3 headings from Markdown while ignoring fenced code blocks.
 */
export function extractHeadings(markdown: string): HeadingItem[] {
  const lines = markdown.split(/\r?\n/);
  const headings: HeadingItem[] = [];
  const nextSlug = createHeadingSlugger();

  let activeFence: string | null = null;

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!activeFence) {
        activeFence = marker;
      } else if (activeFence === marker) {
        activeFence = null;
      }
      continue;
    }

    if (activeFence) continue;

    const headingMatch = line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!headingMatch) continue;

    const level = headingMatch[1].length as 2 | 3;
    const text = stripInlineMarkdown(headingMatch[2]);
    if (!text) continue;

    headings.push({
      id: nextSlug(text),
      text,
      level,
    });
  }

  return headings;
}

/**
 * Estimate reading time and approximate word/character count for Chinese/English technical prose.
 */
export function estimateReadingStats(markdown: string): ReadingStats {
  const withoutCodeBlocks = markdown.replace(/```[\s\S]*?```/g, ' ').replace(/~~~[\s\S]*?~~~/g, ' ');
  const plain = withoutCodeBlocks
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[#>*_`~|[\]()-]/g, ' ');

  const cjkMatches = plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) ?? [];
  const latinMatches = plain.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ').match(/[A-Za-z0-9_]+/g) ?? [];

  const wordCount = cjkMatches.length + latinMatches.length;
  const minutes = Math.max(1, Math.round(cjkMatches.length / 320 + latinMatches.length / 180));

  return { wordCount, minutes };
}

/**
 * Format Article.createdAt in UTC as YYYY-MM-DD (matching BlogList and DESIGN.md Tabular Metadata Rule).
 */
export function formatArticleUtcDate(createdAt: Date | null | undefined): string {
  if (!createdAt) return '';
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return '';
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Build canonical UTC article href (/article/YYYY/MM/DD/slug) per ADR-0002.
 */
export function buildArticleHref(createdAt: Date | null | undefined, slug: string): string {
  const date = createdAt ? new Date(createdAt) : new Date();
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `/article/${yyyy}/${mm}/${dd}/${encodeURIComponent(slug)}`;
}
