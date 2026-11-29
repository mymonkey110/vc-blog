'use client';

import { ArrowUp } from 'lucide-react';

export default function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-2.5 font-ui text-sm text-secondary-text transition-colors hover:bg-surface hover:text-link"
    >
      <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
      <span>回到顶部</span>
    </button>
  );
}
