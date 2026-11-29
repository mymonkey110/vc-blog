'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { applyMetaColorScheme, syncColorSchemeFromStorage } from '@/lib/color-scheme';

export default function AdminLightScope({ children }: { children: ReactNode }) {
  useEffect(() => {
    applyMetaColorScheme('light');
    return () => {
      syncColorSchemeFromStorage({ ignoreAdminCheck: true });
    };
  }, []);

  return <div className="admin-light-scope min-h-screen">{children}</div>;
}
