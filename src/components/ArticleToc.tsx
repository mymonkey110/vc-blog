'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ChevronDown, List, PanelRightClose } from 'lucide-react';
import type { HeadingItem } from '@/utils/articleContent';
import { cn } from '@/lib/utils';

interface ArticleTocProps {
  headings: HeadingItem[];
  variant: 'desktop' | 'mobile';
  onCollapse?: () => void;
}

export default function ArticleToc({ headings, variant, onCollapse }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (variant !== 'desktop' || headings.length === 0) return;

    const elements = headings
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-12% 0px -70% 0px',
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [headings, variant]);

  if (headings.length < 2) {
    return null;
  }

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (variant === 'mobile') {
    return (
      <details
        ref={detailsRef}
        className="group mb-8 rounded-lg border border-border bg-surface/55 lg:hidden"
      >
        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5 font-ui text-sm font-medium text-primary-text transition-colors hover:text-link [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            <List className="size-4 text-secondary-text" strokeWidth={1.75} aria-hidden="true" />
            <span>文章目录</span>
            <span className="font-mono text-xs tabular-nums text-secondary-text">
              {headings.length} 节
            </span>
          </span>
          <ChevronDown
            className="size-4 text-secondary-text transition-transform duration-150 group-open:rotate-180"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </summary>
        <nav
          aria-label="文章目录"
          className="border-t border-border px-4 py-3"
        >
          <ol className="space-y-1">
            {headings.map((item) => (
              <li key={item.id} className={item.level === 3 ? 'pl-4' : undefined}>
                <a
                  href={`#${item.id}`}
                  onClick={() => {
                    if (detailsRef.current) {
                      detailsRef.current.open = false;
                    }
                  }}
                  className="block rounded py-1.5 font-ui text-sm leading-snug text-secondary-text transition-colors hover:text-link"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    );
  }

  return (
    <aside id="desktop-article-toc" aria-label="文章目录" className="hidden lg:block lg:pt-1">
      <div className="sticky top-10 max-h-[calc(100vh-5rem)] overflow-y-auto">
        <div className="mb-3 flex items-center justify-between gap-2 font-ui text-xs font-medium tracking-wider text-secondary-text">
          <div className="inline-flex items-center gap-2">
            <span>目录</span>
            <span className="font-mono tabular-nums opacity-75">{headings.length}</span>
          </div>
          {onCollapse && (
            <button
              type="button"
              onClick={onCollapse}
              aria-expanded={true}
              aria-controls="desktop-article-toc"
              aria-label="收起目录"
              title="收起目录"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-secondary-text transition-colors hover:bg-surface hover:text-link"
            >
              <PanelRightClose className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          )}
        </div>

        <nav aria-label="章节导航" className="border-l border-border">
          <ol className="space-y-1">
            {headings.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      '-ml-px block border-l-2 py-1 text-sm leading-snug font-ui transition-colors',
                      item.level === 3 ? 'pl-5' : 'pl-3',
                      isActive
                        ? 'border-link font-medium text-link'
                        : 'border-transparent text-secondary-text hover:border-border hover:text-primary-text',
                    )}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-5 border-t border-border pt-3">
          <button
            type="button"
            onClick={handleScrollTop}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-ui text-xs text-secondary-text transition-colors hover:text-link"
          >
            <ArrowUp className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>回到顶部</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
