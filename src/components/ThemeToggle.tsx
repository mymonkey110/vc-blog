'use client';

import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  COLOR_SCHEME_STORAGE_KEY,
  syncColorSchemeFromStorage,
  toggleColorScheme,
} from '@/lib/color-scheme';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className }: ThemeToggleProps) {
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === COLOR_SCHEME_STORAGE_KEY) {
        syncColorSchemeFromStorage();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <button
      type="button"
      onClick={() => toggleColorScheme()}
      className={cn(
        'inline-flex min-h-[44px] min-w-[44px] md:min-h-[36px] md:min-w-[36px] items-center justify-center rounded-md text-secondary-text transition-colors hover:bg-surface hover:text-link',
        className,
      )}
    >
      <span className="theme-only-light items-center justify-center">
        <Moon className="size-[18px] md:size-4" strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">切换到暗色主题</span>
      </span>
      <span className="theme-only-dark items-center justify-center">
        <Sun className="size-[18px] md:size-4" strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">切换到浅色主题</span>
      </span>
    </button>
  );
}
