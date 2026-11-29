'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockCopyButtonProps {
  code: string;
}

export default function CodeBlockCopyButton({ code }: CodeBlockCopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? '代码已复制到剪贴板' : '复制代码'}
      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-1.5 rounded px-2.5 py-1 font-ui text-xs text-[#c8c4bc] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#79b0e3]"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-[#79b0e3]" strokeWidth={1.75} aria-hidden="true" />
          <span>已复制</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>复制</span>
        </>
      )}
    </button>
  );
}
