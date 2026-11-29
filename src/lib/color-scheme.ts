export type ResolvedColorScheme = 'light' | 'dark';
export type StoredColorScheme = ResolvedColorScheme | null;
export type MetaColorSchemeContent = 'light' | 'dark' | 'light dark';

export const COLOR_SCHEME_STORAGE_KEY = 'color-scheme';
export const COLOR_SCHEME_CHANGE_EVENT = 'vc-color-scheme-change';

/**
 * 阻塞式首屏初始化脚本（紧随 <meta name="color-scheme"> 执行，仅用于防 FOUC）。
 * - /admin 路径强制锁定为 light（遵守 ADR-0006）
 * - 前台读取 localStorage 覆盖值，无覆盖或异常时回退为 'light dark' 跟随系统
 */
export const COLOR_SCHEME_INIT_SCRIPT = `(function(){try{var m=document.querySelector('meta[name="color-scheme"]');if(!m)return;var p=location.pathname;if(p==='/admin'||p.indexOf('/admin/')===0){m.content='light';return;}var v=localStorage.getItem('${COLOR_SCHEME_STORAGE_KEY}');m.content=v==='light'||v==='dark'?v:'light dark';}catch(e){}})();`;

export function isAdminPath(pathname?: string): boolean {
  const path =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '');
  return path === '/admin' || path.startsWith('/admin/');
}

export function getSystemColorScheme(): ResolvedColorScheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredColorScheme(): StoredColorScheme {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const value = window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function getColorSchemeMeta(): HTMLMetaElement | null {
  if (typeof document === 'undefined') {
    return null;
  }
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

export function getEffectiveColorScheme(): ResolvedColorScheme {
  const metaContent = getColorSchemeMeta()?.content;
  if (metaContent === 'light' || metaContent === 'dark') {
    return metaContent;
  }
  const stored = getStoredColorScheme();
  if (stored) {
    return stored;
  }
  return getSystemColorScheme();
}

export function applyMetaColorScheme(content: MetaColorSchemeContent): void {
  if (typeof document === 'undefined') {
    return;
  }
  let meta = getColorSchemeMeta();
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    document.head.appendChild(meta);
  }
  meta.content = content;

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(COLOR_SCHEME_CHANGE_EVENT));
  }
}

export function syncColorSchemeFromStorage(options?: { ignoreAdminCheck?: boolean }): void {
  if (!options?.ignoreAdminCheck && isAdminPath()) {
    applyMetaColorScheme('light');
    return;
  }
  const stored = getStoredColorScheme();
  applyMetaColorScheme(stored ?? 'light dark');
}

/**
 * 两态智能切换：
 * 1. 目标主题为当前实际渲染主题的反面（而非系统主题的反面）。
 * 2. 若目标主题与系统不同，则持久化覆盖；若与系统相同，则清除存储并恢复 'light dark' 跟随系统。
 * 3. 即使 localStorage 不可用，也会把目标主题应用到当前页面。
 */
export function toggleColorScheme(): ResolvedColorScheme {
  const current = getEffectiveColorScheme();
  const target: ResolvedColorScheme = current === 'dark' ? 'light' : 'dark';
  const system = getSystemColorScheme();

  if (target !== system) {
    try {
      window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, target);
    } catch {
      // 忽略隐私模式或禁用存储异常，依然生效于当前页
    }
    applyMetaColorScheme(target);
  } else {
    try {
      window.localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    } catch {
      // 忽略存储异常
    }
    applyMetaColorScheme('light dark');
  }

  return target;
}

/**
 * 订阅当前生效配色方案的变化（本地切换、跨标签页 storage 同步、系统 prefers-color-scheme 变化）。
 * 注意：绝不在系统主题变化时主动清除已保存的用户覆盖。
 */
export function subscribeColorSchemeChange(
  onChange: (scheme: ResolvedColorScheme) => void,
): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const notify = () => {
    onChange(getEffectiveColorScheme());
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== COLOR_SCHEME_STORAGE_KEY) {
      return;
    }
    syncColorSchemeFromStorage();
  };

  window.addEventListener(COLOR_SCHEME_CHANGE_EVENT, notify);
  window.addEventListener('storage', handleStorage);

  const mediaQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;

  const handleMediaChange = () => {
    notify();
  };

  if (mediaQuery) {
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMediaChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleMediaChange);
    }
  }

  return () => {
    window.removeEventListener(COLOR_SCHEME_CHANGE_EVENT, notify);
    window.removeEventListener('storage', handleStorage);
    if (mediaQuery) {
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleMediaChange);
      } else if (typeof mediaQuery.removeListener === 'function') {
        mediaQuery.removeListener(handleMediaChange);
      }
    }
  };
}
