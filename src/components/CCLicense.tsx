import React from 'react';
import Link from 'next/link';

interface CCLicenseProps {
  articleUrl: string;
}

const CCLicense: React.FC<CCLicenseProps> = ({ articleUrl }) => {
  const decodedUrl = decodeURIComponent(articleUrl);

  return (
    <aside
      aria-label="版权声明"
      className="mt-12 rounded-r border border-border border-l-[3px] bg-surface p-4 sm:p-5 font-ui text-sm leading-relaxed text-primary-text space-y-2"
      style={{ borderLeftColor: 'var(--license-accent)' }}
    >
      <div>
        <span className="font-semibold text-primary-text">本文作者：</span>
        <Link
          href="/about"
          className="text-link transition-colors hover:text-link-hover hover:underline"
        >
          Michael Jiang（麦克·蒋）
        </Link>
      </div>
      <div className="break-all">
        <span className="font-semibold text-primary-text">本文链接：</span>
        <a
          href={articleUrl}
          className="font-mono text-xs sm:text-sm text-link transition-colors hover:text-link-hover hover:underline"
        >
          {decodedUrl}
        </a>
      </div>
      <div className="text-secondary-text">
        <span className="font-semibold text-primary-text">版权声明：</span>
        本博客所有文章除特别声明外，均采用
        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans"
          className="mx-1 text-link transition-colors hover:text-link-hover hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          CC BY-NC-SA 4.0
        </a>
        许可协议。转载请注明出处。
      </div>
    </aside>
  );
};

export default CCLicense;
