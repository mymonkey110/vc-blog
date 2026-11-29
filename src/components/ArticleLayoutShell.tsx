'use client';

import { useState, type ReactNode } from 'react';
import { PanelRightOpen } from 'lucide-react';
import ArticleToc from '@/components/ArticleToc';
import type { HeadingItem } from '@/utils/articleContent';
import { cn } from '@/lib/utils';

interface ArticleLayoutShellProps {
  headings: HeadingItem[];
  children: ReactNode;
}

export default function ArticleLayoutShell({ headings, children }: ArticleLayoutShellProps) {
  const [isTocCollapsed, setIsTocCollapsed] = useState(false);
  const hasToc = headings.length >= 2;

  if (!hasToc) {
    return <div className="max-w-[68ch]">{children}</div>;
  }

  return (
    <div
      className={cn(
        'lg:grid lg:transition-[grid-template-columns,gap] lg:duration-200 lg:ease-out',
        isTocCollapsed
          ? 'lg:grid-cols-[minmax(0,1fr)_36px] lg:gap-5'
          : 'lg:grid-cols-[minmax(0,1fr)_196px] lg:gap-12',
      )}
    >
      {children}

      {isTocCollapsed ? (
        <aside aria-label="文章目录（已收起）" className="hidden lg:block lg:pt-1">
          <div className="sticky top-10 flex justify-end">
            <button
              type="button"
              onClick={() => setIsTocCollapsed(false)}
              aria-expanded={false}
              aria-controls="desktop-article-toc"
              aria-label="展开目录"
              title="展开目录"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface/65 text-secondary-text transition-colors hover:border-link/40 hover:bg-surface hover:text-link"
            >
              <PanelRightOpen className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </aside>
      ) : (
        <ArticleToc
          headings={headings}
          variant="desktop"
          onCollapse={() => setIsTocCollapsed(true)}
        />
      )}
    </div>
  );
}
