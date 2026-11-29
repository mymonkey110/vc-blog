'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ImageOff, X, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArticleImageProps {
  src: string;
  alt?: string;
  className?: string;
  useNativeImg?: boolean;
}

export default function ArticleImage({
  src,
  alt = '',
  className,
  useNativeImg = false,
}: ArticleImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  const trimmedAlt = alt.trim();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (hasError) {
    return (
      <figure className={cn('my-8 rounded-lg border border-border bg-surface/60 px-4 py-8 text-center', className)}>
        <div className="inline-flex flex-col items-center gap-2 text-secondary-text">
          <ImageOff className="size-6 opacity-70" strokeWidth={1.75} aria-hidden="true" />
          <p className="font-ui text-sm">图片加载失败</p>
          {trimmedAlt && <figcaption className="font-ui text-xs text-secondary-text/80">{trimmedAlt}</figcaption>}
        </div>
      </figure>
    );
  }

  return (
    <>
      <figure className={cn('my-8 flex flex-col items-center', className)}>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={trimmedAlt ? `放大查看图片：${trimmedAlt}` : '放大查看文章图片'}
          className="group relative block max-w-full cursor-zoom-in overflow-hidden rounded-lg border border-border bg-surface/40 text-left transition-colors hover:border-link/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        >
          {useNativeImg ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={trimmedAlt}
              className="block max-w-full h-auto"
              loading="lazy"
              decoding="async"
              onError={() => setHasError(true)}
            />
          ) : (
            <Image
              src={src}
              alt={trimmedAlt}
              width={0}
              height={0}
              sizes="(max-width: 768px) 100vw, 768px"
              style={{ width: '100%', height: 'auto' }}
              className="block"
              onError={() => setHasError(true)}
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-primary-text/80 px-2 py-1 font-ui text-xs text-background opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <ZoomIn className="size-3.5" strokeWidth={1.75} />
            <span>查看大图</span>
          </span>
        </button>

        {trimmedAlt && (
          <figcaption className="mt-2.5 max-w-[60ch] text-center font-ui text-sm leading-normal text-secondary-text">
            {trimmedAlt}
          </figcaption>
        )}
      </figure>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={trimmedAlt || '大图预览'}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 p-4 sm:p-8"
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="关闭大图预览"
            className="fixed top-4 right-4 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/20 bg-black/60 text-white transition-colors hover:bg-black/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79b0e3]"
          >
            <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div
            className="flex max-h-[88vh] max-w-[94vw] flex-col items-center gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={trimmedAlt}
              className="max-h-[80vh] max-w-[92vw] rounded-lg border border-white/15 bg-[#faf8f5] object-contain"
            />
            {trimmedAlt && (
              <p className="max-w-[70ch] text-center font-ui text-sm text-[#e6e2da]">{trimmedAlt}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
