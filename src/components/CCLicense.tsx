import React from 'react';

interface CCLicenseProps {
  articleUrl: string;
}

const CCLicense: React.FC<CCLicenseProps> = ({ articleUrl }) => {
  return (
    <div
      className="mt-16 rounded-r border border-border border-l-[3px] bg-surface p-4 text-sm leading-relaxed text-primary-text font-article"
      style={{ borderLeftColor: 'var(--license-accent)' }}
    >
      <div className="mb-2">
        <span className="font-bold">本文作者：</span>
        Michael Jiang
      </div>
      <div className="mb-2 break-all">
        <span className="font-bold">本文链接：</span>
        <a href={articleUrl} className="text-link transition-colors hover:text-link-hover hover:underline">
          {decodeURIComponent(articleUrl)}
        </a>
      </div>
      <div>
        <span className="font-bold">版权声明：</span>
        本博客所有文章除特别声明外，均采用
        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans"
          className="mx-1 text-link transition-colors hover:text-link-hover hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          CC BY-NC-SA 4.0
        </a>
        许可协议。转载请注明出处！
      </div>
    </div>
  );
};

export default CCLicense;
