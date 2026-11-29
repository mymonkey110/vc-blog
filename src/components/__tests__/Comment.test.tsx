import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Comment from '../Comment';
import { COLOR_SCHEME_STORAGE_KEY, toggleColorScheme } from '@/lib/color-scheme';

let mountCount = 0;
let lastEmbedProps: { shortname: string; config: { identifier: string; url: string; title: string } } | null =
  null;

vi.mock('disqus-react', () => ({
  DiscussionEmbed: (props: {
    shortname: string;
    config: { identifier: string; url: string; title: string };
  }) => {
    const [instanceId] = React.useState(() => ++mountCount);
    lastEmbedProps = props;
    return <div data-testid="disqus-embed" data-instance={instanceId} />;
  },
}));

const mockUsePathname = vi.fn(() => '/article/2025/05/01/hello-world');

vi.mock('next/navigation', () => ({
  usePathname: () => mockUsePathname(),
}));

describe('Comment (Disqus theme sync)', () => {
  const originalShortname = process.env.NEXT_PUBLIC_DISQUS_SHORTNAME;
  const originalDomain = process.env.NEXT_PUBLIC_DOMAIN;

  beforeEach(() => {
    mountCount = 0;
    lastEmbedProps = null;
    window.localStorage.clear();
    window.history.replaceState({}, '', '/article/2025/05/01/hello-world');
    process.env.NEXT_PUBLIC_DISQUS_SHORTNAME = 'vc-blog-test';
    process.env.NEXT_PUBLIC_DOMAIN = 'https://michael-j.net';

    document.head.querySelectorAll('meta[name="color-scheme"]').forEach((node) => node.remove());
    const meta = document.createElement('meta');
    meta.name = 'color-scheme';
    meta.content = 'light dark';
    document.head.appendChild(meta);
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_DISQUS_SHORTNAME = originalShortname;
    process.env.NEXT_PUBLIC_DOMAIN = originalDomain;
    vi.restoreAllMocks();
  });

  it('preserves Hexo Disqus identifier and remounts when effective color scheme toggles', () => {
    let isDark = false;
    const listeners = new Set<(event: MediaQueryListEvent) => void>();

    window.matchMedia = vi.fn().mockReturnValue({
      get matches() {
        return isDark;
      },
      media: '(prefers-color-scheme: dark)',
      addEventListener: vi.fn((type: string, cb: (event: MediaQueryListEvent) => void) => {
        if (type === 'change') listeners.add(cb);
      }),
      removeEventListener: vi.fn((type: string, cb: (event: MediaQueryListEvent) => void) => {
        if (type === 'change') listeners.delete(cb);
      }),
    } as unknown as MediaQueryList);

    render(<Comment title="测试文章" />);

    expect(lastEmbedProps?.config.identifier).toBe('2025/05/01/hello-world/');
    expect(screen.getByTestId('disqus-embed')).toHaveAttribute('data-instance', '1');

    // Toggle light -> dark: Disqus remounts to match new host luminance
    act(() => {
      toggleColorScheme();
    });
    expect(screen.getByTestId('disqus-embed')).toHaveAttribute('data-instance', '2');

    // While dark override is pinned, OS switching to dark does NOT change effective scheme -> no remount
    act(() => {
      isDark = true;
      listeners.forEach((cb) => cb({ matches: true } as MediaQueryListEvent));
    });
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');
    expect(screen.getByTestId('disqus-embed')).toHaveAttribute('data-instance', '2');
  });
});
