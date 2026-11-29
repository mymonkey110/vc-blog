import '../styles/globals.css';
import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { GoogleTagManager } from '@next/third-parties/google';
import { COLOR_SCHEME_INIT_SCRIPT } from '@/lib/color-scheme';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_DOMAIN || 'https://michael-j.net'),
  title: '修行码农',
  description: '代码❤技术❤生活',
  icons: {
    icon: '/favicon.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: './',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f5' },
    { media: '(prefers-color-scheme: dark)', color: '#161614' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <GoogleTagManager gtmId="GTM-NHDX7Q36" />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
