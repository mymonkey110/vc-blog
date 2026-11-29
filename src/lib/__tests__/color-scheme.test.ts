import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  COLOR_SCHEME_INIT_SCRIPT,
  COLOR_SCHEME_STORAGE_KEY,
  applyMetaColorScheme,
  getEffectiveColorScheme,
  getStoredColorScheme,
  subscribeColorSchemeChange,
  toggleColorScheme,
} from '../color-scheme';

function createMatchMediaMock(initialDark: boolean) {
  let matches = initialDark;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  const mql = {
    get matches() {
      return matches;
    },
    media: '(prefers-color-scheme: dark)',
    onchange: null,
    addEventListener: vi.fn((type: string, listener: (event: MediaQueryListEvent) => void) => {
      if (type === 'change') {
        listeners.add(listener);
      }
    }),
    removeEventListener: vi.fn((type: string, listener: (event: MediaQueryListEvent) => void) => {
      if (type === 'change') {
        listeners.delete(listener);
      }
    }),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as unknown as MediaQueryList;

  const setSystemDark = (nextDark: boolean) => {
    matches = nextDark;
    const event = { matches: nextDark, media: mql.media } as MediaQueryListEvent;
    listeners.forEach((listener) => listener(event));
  };

  window.matchMedia = vi.fn().mockReturnValue(mql);
  return { mql, setSystemDark };
}

function resetMeta(content = 'light dark') {
  document.head.querySelectorAll('meta[name="color-scheme"]').forEach((node) => node.remove());
  const meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = content;
  document.head.appendChild(meta);
  return meta;
}

describe('color-scheme utilities', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
    resetMeta('light dark');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('follows the two-state smart toggle lifecycle without retroactively clearing pinned overrides', () => {
    const { setSystemDark } = createMatchMediaMock(false);
    const meta = resetMeta('light dark');

    expect(getEffectiveColorScheme()).toBe('light');
    expect(getStoredColorScheme()).toBeNull();

    // 1. OS is light; user toggles -> stores 'dark', site turns dark
    expect(toggleColorScheme()).toBe('dark');
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');
    expect(meta.content).toBe('dark');

    // 2. OS switches to dark -> stored override MUST be kept (not retroactively cleared)
    const listener = vi.fn();
    const unsubscribe = subscribeColorSchemeChange(listener);
    setSystemDark(true);
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');
    expect(meta.content).toBe('dark');
    expect(getEffectiveColorScheme()).toBe('dark');

    // 3. OS switches back to light -> site stays dark
    setSystemDark(false);
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');
    expect(meta.content).toBe('dark');
    expect(getEffectiveColorScheme()).toBe('dark');

    // 4. User toggles back to light (matching OS) -> removes stored value and restores 'light dark'
    expect(toggleColorScheme()).toBe('light');
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBeNull();
    expect(meta.content).toBe('light dark');
    expect(getEffectiveColorScheme()).toBe('light');

    unsubscribe();
  });

  it('supports toggling from dark OS preference to light override and back to system', () => {
    createMatchMediaMock(true);
    const meta = resetMeta('light dark');

    expect(getEffectiveColorScheme()).toBe('dark');

    expect(toggleColorScheme()).toBe('light');
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('light');
    expect(meta.content).toBe('light');

    expect(toggleColorScheme()).toBe('dark');
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBeNull();
    expect(meta.content).toBe('light dark');
  });

  it('still applies theme to the page when localStorage throws', () => {
    createMatchMediaMock(false);
    const meta = resetMeta('light dark');

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    expect(() => toggleColorScheme()).not.toThrow();
    expect(meta.content).toBe('dark');
    expect(getEffectiveColorScheme()).toBe('dark');

    expect(() => toggleColorScheme()).not.toThrow();
    expect(meta.content).toBe('light dark');
  });

  it('syncs across tabs on window storage events', () => {
    createMatchMediaMock(false);
    const meta = resetMeta('light dark');
    const listener = vi.fn();
    const unsubscribe = subscribeColorSchemeChange(listener);

    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, 'dark');
    window.dispatchEvent(
      new StorageEvent('storage', {
        key: COLOR_SCHEME_STORAGE_KEY,
        newValue: 'dark',
      }),
    );

    expect(meta.content).toBe('dark');
    expect(listener).toHaveBeenCalledWith('dark');

    window.localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    window.dispatchEvent(
      new StorageEvent('storage', {
        key: COLOR_SCHEME_STORAGE_KEY,
        newValue: null,
      }),
    );

    expect(meta.content).toBe('light dark');
    expect(listener).toHaveBeenLastCalledWith('light');

    unsubscribe();
  });

  it('runs COLOR_SCHEME_INIT_SCRIPT cleanly on frontend and forces light on /admin', () => {
    const meta = resetMeta('light dark');

    // Stored 'dark' on Blog Frontend
    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, 'dark');
    window.history.replaceState({}, '', '/article/2025/01/01/test');
    new Function(COLOR_SCHEME_INIT_SCRIPT)();
    expect(meta.content).toBe('dark');

    // Invalid value falls back to 'light dark'
    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, 'sepia');
    new Function(COLOR_SCHEME_INIT_SCRIPT)();
    expect(meta.content).toBe('light dark');

    // /admin always forces light even when 'dark' is stored
    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, 'dark');
    window.history.replaceState({}, '', '/admin/articles');
    new Function(COLOR_SCHEME_INIT_SCRIPT)();
    expect(meta.content).toBe('light');

    // Exact /admin path also forces light
    applyMetaColorScheme('dark');
    window.history.replaceState({}, '', '/admin');
    new Function(COLOR_SCHEME_INIT_SCRIPT)();
    expect(meta.content).toBe('light');
  });
});
