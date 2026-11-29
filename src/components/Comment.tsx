'use client';

import { useEffect, useRef, useState } from 'react';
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

export default function Comment({ title }: CommentProps) {
  const disqusShortname = process.env.NEXT_PUBLIC_DISQUS_SHORTNAME;
  const domain = process.env.NEXT_PUBLIC_DOMAIN;
  const pathname = usePathname();
  const [themeRevision, setThemeRevision] = useState(0);
  const currentSchemeRef = useRef<ResolvedColorScheme | null>(null);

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

  if (!disqusShortname || !domain) {
    return (
      <div className="text-sm font-ui text-secondary-text italic">
        Disqus configuration is missing. Please set NEXT_PUBLIC_DISQUS_SHORTNAME and
        NEXT_PUBLIC_DOMAIN in .env file.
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
    <div className="mt-4">
      <DiscussionEmbed key={themeRevision} shortname={disqusShortname} config={disqusConfig} />
    </div>
  );
}
