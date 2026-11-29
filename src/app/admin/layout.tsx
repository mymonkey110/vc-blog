import type { ReactNode } from 'react';
import AdminLightScope from '@/components/AdminLightScope';

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <AdminLightScope>{children}</AdminLightScope>;
}
