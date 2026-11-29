'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DiscussionEmbed } from 'disqus-react';
import { usePathname } from 'next/navigation';
import {
  getEffectiveColorScheme,
  subscribeColorSchemeChange,
  type ResolvedColorScheme,
} from '@/lib/color-scheme';

interface CommentProps {
  title: string;
}

const DISQUS_LOAD_TIMEOUT_MS = 6000;

export default function Comment({ title }: CommentProps) {
  const disqusShortname = process.env.NEXT_PUBLIC_DISQUS_SHORTNAME;
  const domain = process.env.NEXT_PUBLIC_DOMAIN;
  const pathname = usePathname();
  const [themeRevision, setThemeRevision] = useState(0);
  const [statusByKey, setStatusByKey] = useState<{
    key: string;
    status: 'loaded' | 'slow';
  } | null>(null);
  const currentSchemeRef = useRef<ResolvedColorScheme | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const embedKey = `${pathname ?? ''}:${themeRevision}`;
  const embedStatus: 'loading' | 'loaded' | 'slow' =
    statusByKey?.key === embedKey ? statusByKey.status : 'loading';

  useEffect(() => {
    currentSchemeRef.current = getEffectiveColorScheme();

    return subscribeColorSchemeChange((nextScheme) => {
      if (currentSchemeRef.current !== null && nextScheme !== currentSchemeRef.current) {
        currentSchemeRef.current = nextScheme;
        setThemeRevision((rev) => rev + 1);
      } else {
        currentSchemeRef.current = nextScheme;
      }
    });
  }, []);

  useEffect(() => {
    if (!disqusShortname || !domain) return;

    const container = containerRef.current;

    const markLoadedIfIframePresent = () => {
      if (container?.querySelector('iframe')) {
        setStatusByKey({ key: embedKey, status: 'loaded' });
        return true;
      }
      return false;
    };

    const observer =
      typeof MutationObserver !== 'undefined' && container
        ? new MutationObserver((_mutations, obs) => {
            if (markLoadedIfIframePresent()) {
              obs.disconnect();
            }
          })
        : null;

    if (observer && container) {
      observer.observe(container, { childList: true, subtree: true });
    }

    const timeoutId = setTimeout(() => {
      if (!markLoadedIfIframePresent()) {
        setStatusByKey({ key: embedKey, status: 'slow' });
      }
    }, DISQUS_LOAD_TIMEOUT_MS);

    return () => {
      clearTimeout(timeoutId);
      observer?.disconnect();
    };
  }, [disqusShortname, domain, embedKey]);

  if (!disqusShortname || !domain) {
    return (
      <div className="rounded-lg border border-border bg-surface/50 px-4 py-3 font-ui text-sm text-secondary-text">
        评论服务暂未配置。如需就本文内容交流，欢迎前往{' '}
        <Link href="/about" className="text-link hover:text-link-hover hover:underline">
          关于页面
        </Link>{' '}
        联系作者。
      </div>
    );
  }

  const decodedPathname = decodeURI(pathname || '');
  const finalUrl = `${domain}${encodeURI(decodedPathname).toLowerCase()}`;
  const oldIdentifier =
    title === 'about'
      ? 'about/index.html'
      : decodedPathname.startsWith('/article/')
        ? decodedPathname.replace('/article/', '') + '/'
        : decodedPathname;

  const disqusConfig = {
    url: finalUrl,
    identifier: oldIdentifier,
    title: title,
  };

  return (
    <div ref={containerRef} className="mt-4">
      {embedStatus === 'loading' && (
        <p className="mb-3 font-ui text-xs text-secondary-text">正在加载 Disqus 评论区…</p>
      )}
      {embedStatus === 'slow' && (
        <div className="mb-4 rounded-lg border border-border bg-surface/50 px-4 py-3 font-ui text-sm leading-relaxed text-secondary-text">
          评论区由 Disqus 托管，当前网络环境下可能加载较慢或受限。你可以稍候刷新，或通过{' '}
          <Link href="/about" className="text-link hover:text-link-hover hover:underline">
            关于页面
          </Link>{' '}
          的邮箱与 GitHub 与作者交流。
        </div>
      )}
      <DiscussionEmbed key={themeRevision} shortname={disqusShortname} config={disqusConfig} />
    </div>
  );
}
