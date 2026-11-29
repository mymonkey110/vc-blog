import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ThemeToggle from '../ThemeToggle';
import { COLOR_SCHEME_STORAGE_KEY } from '@/lib/color-scheme';

function setupEnv(systemDark = false) {
  window.localStorage.clear();
  window.history.replaceState({}, '', '/');

  document.head.querySelectorAll('meta[name="color-scheme"]').forEach((node) => node.remove());
  const meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = 'light dark';
  document.head.appendChild(meta);

  window.matchMedia = vi.fn().mockReturnValue({
    matches: systemDark,
    media: '(prefers-color-scheme: dark)',
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as MediaQueryList);

  return meta;
}

describe('ThemeToggle', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders both light and dark declarative branches for zero-FOUC accessibility', () => {
    setupEnv(false);
    render(<ThemeToggle />);

    const button = screen.getByRole('button');
    expect(button.querySelector('.theme-only-light')).toBeInTheDocument();
    expect(button.querySelector('.theme-only-dark')).toBeInTheDocument();
    expect(screen.getByText('切换到暗色主题')).toHaveClass('sr-only');
    expect(screen.getByText('切换到浅色主题')).toHaveClass('sr-only');
  });

  it('toggles color scheme meta and storage on click', () => {
    const meta = setupEnv(false);
    render(<ThemeToggle />);

    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(meta.content).toBe('dark');
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');

    fireEvent.click(button);
    expect(meta.content).toBe('light dark');
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBeNull();
  });

  it('syncs meta content when storage changes in another tab', () => {
    const meta = setupEnv(false);
    render(<ThemeToggle />);

    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, 'dark');
    window.dispatchEvent(
      new StorageEvent('storage', {
        key: COLOR_SCHEME_STORAGE_KEY,
        newValue: 'dark',
      }),
    );

    expect(meta.content).toBe('dark');
  });
});
