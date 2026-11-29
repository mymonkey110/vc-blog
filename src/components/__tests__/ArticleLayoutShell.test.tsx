import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ArticleLayoutShell from '../ArticleLayoutShell';
import type { HeadingItem } from '@/utils/articleContent';

const SAMPLE_HEADINGS: HeadingItem[] = [
  { id: '背景', text: '背景', level: 2 },
  { id: 'story-1', text: 'Story-1', level: 2 },
  { id: '方案对比', text: '方案对比', level: 3 },
];

describe('ArticleLayoutShell', () => {
  it('toggles desktop TOC collapsed state and widens article grid track', () => {
    const { container } = render(
      <ArticleLayoutShell headings={SAMPLE_HEADINGS}>
        <article>文章正文</article>
      </ArticleLayoutShell>,
    );

    const grid = container.firstElementChild as HTMLElement;
    expect(grid.className).toContain('lg:grid-cols-[minmax(0,1fr)_196px]');
    expect(screen.getByRole('button', { name: '收起目录' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('link', { name: 'Story-1' })).toBeInTheDocument();

    // Collapse TOC -> grid shrinks right rail to 36px so article widens
    fireEvent.click(screen.getByRole('button', { name: '收起目录' }));

    expect(grid.className).toContain('lg:grid-cols-[minmax(0,1fr)_36px]');
    expect(screen.queryByRole('link', { name: 'Story-1' })).toBeNull();
    const expandBtn = screen.getByRole('button', { name: '展开目录' });
    expect(expandBtn).toHaveAttribute('aria-expanded', 'false');

    // Expand TOC again -> restores 196px rail and heading links
    fireEvent.click(expandBtn);
    expect(grid.className).toContain('lg:grid-cols-[minmax(0,1fr)_196px]');
    expect(screen.getByRole('link', { name: 'Story-1' })).toBeInTheDocument();
  });

  it('renders single column without TOC controls when fewer than 2 headings exist', () => {
    render(
      <ArticleLayoutShell headings={[{ id: '仅一节', text: '仅一节', level: 2 }]}>
        <article>短文正文</article>
      </ArticleLayoutShell>,
    );

    expect(screen.queryByRole('button', { name: '收起目录' })).toBeNull();
    expect(screen.queryByRole('button', { name: '展开目录' })).toBeNull();
  });
});
