import { describe, expect, it } from 'vitest';
import {
  buildArticleHref,
  estimateReadingStats,
  extractHeadings,
  formatArticleUtcDate,
  slugifyHeading,
} from '@/utils/articleContent';

describe('articleContent utilities', () => {
  it('extracts h2 and h3 headings while ignoring fenced code blocks and deduplicating ids', () => {
    const md = [
      '# Ignored H1',
      '## 架构背景',
      '```yaml',
      '## Not a heading inside code',
      '```',
      '### 调度与死锁',
      '## 架构背景',
      '### `LocalStorage` [设计](https://example.com)',
    ].join('\n');

    expect(extractHeadings(md)).toEqual([
      { id: '架构背景', text: '架构背景', level: 2 },
      { id: '调度与死锁', text: '调度与死锁', level: 3 },
      { id: '架构背景-2', text: '架构背景', level: 2 },
      { id: 'localstorage-设计', text: 'LocalStorage 设计', level: 3 },
    ]);
  });

  it('slugifies punctuation-only headings safely', () => {
    expect(slugifyHeading('***')).toBe('section');
    expect(slugifyHeading('DDD 务实篇（一）')).toBe('ddd-务实篇一');
  });

  it('estimates reading time with a 1-minute floor', () => {
    expect(estimateReadingStats('短文测试')).toEqual({ wordCount: 4, minutes: 1 });
    const longChinese = '架构'.repeat(400);
    expect(estimateReadingStats(longChinese).minutes).toBeGreaterThanOrEqual(2);
  });

  it('formats UTC dates and canonical article URLs without local-timezone drift', () => {
    const midnightUtc = new Date('2020-07-02T00:15:00.000Z');
    expect(formatArticleUtcDate(midnightUtc)).toBe('2020-07-02');
    expect(buildArticleHref(midnightUtc, '扩展字段')).toBe(
      `/article/2020/07/02/${encodeURIComponent('扩展字段')}`,
    );
  });
});
