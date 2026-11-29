import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { extractHeadings } from '@/utils/articleContent';

describe('MarkdownRenderer article reading enhancements', () => {
  it('renders unlabelled fenced code blocks without inline-code class or leaked node attributes', () => {
    const md = '```\napiVersion: v1\nkind: Pod\n```';
    const { container } = render(<MarkdownRenderer content={md} />);

    const wrapper = container.querySelector('[data-enhance-code-block="true"]');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper?.textContent).toContain('CODE');
    expect(wrapper?.textContent).toContain('apiVersion: v1');

    // Must not apply inline-code styling inside fenced code blocks
    expect(container.querySelector('code.inline-code')).toBeNull();
    expect(container.innerHTML).not.toContain('node="[object Object]"');

    // Copy button is available
    expect(screen.getByRole('button', { name: '复制代码' })).toBeInTheDocument();
  });

  it('assigns deterministic heading ids matching extractHeadings', () => {
    const md = '## 概览\n\n正文内容\n\n### 细节\n\n## 概览\n';
    const expected = extractHeadings(md);
    const { container } = render(<MarkdownRenderer content={md} />);

    expected.forEach((heading) => {
      const el = container.querySelector(`h${heading.level}[id="${heading.id}"]`);
      expect(el).toBeInTheDocument();
      const anchor = el?.querySelector(`a[href="#${heading.id}"]`);
      expect(anchor).toBeInTheDocument();
    });
  });

  it('renders standalone images as figures with captions, no undefined class, and lightbox preview', () => {
    const md = '![系统架构总览](/images/posts/demo.png)';
    const { container } = render(<MarkdownRenderer content={md} />);

    expect(container.innerHTML).not.toContain('undefined');
    const figure = container.querySelector('figure');
    expect(figure).toBeInTheDocument();
    expect(figure?.querySelector('figcaption')).toHaveTextContent('系统架构总览');

    const trigger = screen.getByRole('button', { name: '放大查看图片：系统架构总览' });
    fireEvent.click(trigger);
    expect(screen.getByRole('dialog', { name: '系统架构总览' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('wraps markdown tables inside a horizontal scroll wrapper', () => {
    const md = '| param_1 | type |\n| --- | --- |\n| foo | string |';
    const { container } = render(<MarkdownRenderer content={md} />);

    const table = container.querySelector('table');
    expect(table).toBeInTheDocument();
    expect(table?.parentElement?.className).toContain('tableWrapper');
  });
});
