import React, { isValidElement, type ComponentProps, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Link2 } from 'lucide-react';
import ArticleImage from '@/components/ArticleImage';
import CodeBlockCopyButton from '@/components/CodeBlockCopyButton';
import { createHeadingSlugger } from '@/utils/articleContent';
import { cn } from '@/lib/utils';
import styles from '@/styles/markdown.module.css';

interface MarkdownAstNode {
  type?: string;
  tagName?: string;
  value?: string;
  children?: MarkdownAstNode[];
}

function extractReactText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractReactText).join('');
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractReactText(node.props.children);
  }
  return '';
}

function isStandaloneImageParagraph(astNode?: MarkdownAstNode): boolean {
  if (!astNode?.children?.length) return false;
  const meaningful = astNode.children.filter(
    (child) => !(child.type === 'text' && (!child.value || !child.value.trim())),
  );
  return meaningful.length === 1 && meaningful[0].tagName === 'img';
}

const CustomImage = ({
  src,
  alt,
  className,
}: {
  node?: MarkdownAstNode;
  src?: string | Blob;
  alt?: string;
  className?: string;
}) => {
  if (!src) return null;
  const imageUrl = typeof src === 'string' ? src.trim() : '';
  if (!imageUrl) return null;

  const isLocalImage = imageUrl.startsWith('/') && !imageUrl.startsWith('//');
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <ArticleImage
      src={imageUrl}
      alt={alt || ''}
      className={className}
      useNativeImg={!isLocalImage && isDevelopment}
    />
  );
};

interface CodeChildProps {
  className?: string;
  children?: ReactNode;
}

const ServerPre = ({
  children,
  className,
}: ComponentProps<'pre'> & { node?: MarkdownAstNode }) => {
  let language = '';
  let codeContent = '';

  if (isValidElement<CodeChildProps>(children)) {
    const codeClassName = children.props.className || '';
    const match = /language-([^\s]+)/.exec(codeClassName);
    language = match ? match[1] : '';
    codeContent = extractReactText(children.props.children).replace(/\n$/, '');
  } else if (typeof children === 'string') {
    const match = /language-([^\s]+)/.exec(className || '');
    language = match ? match[1] : '';
    codeContent = children.replace(/\n$/, '');
  } else {
    codeContent = extractReactText(children).replace(/\n$/, '');
  }

  const displayLabel = language ? language.toUpperCase() : 'CODE';

  return (
    <div className={styles.codeBlockContainer} data-enhance-code-block="true">
      <div className={styles.codeBlockHeader}>
        <span className={styles.codeBlockLang}>{displayLabel}</span>
        {codeContent && <CodeBlockCopyButton code={codeContent} />}
      </div>

      {language && codeContent ? (
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            padding: 0,
            background: 'transparent',
            fontSize: 'inherit',
            fontFamily: 'inherit',
            lineHeight: 'inherit',
          }}
          codeTagProps={{
            style: {
              fontFamily: 'inherit',
              fontSize: 'inherit',
              lineHeight: 'inherit',
            },
          }}
        >
          {codeContent}
        </SyntaxHighlighter>
      ) : (
        <pre className={styles.plainCodePre}>
          <code className={styles.plainCode}>{codeContent}</code>
        </pre>
      )}
    </div>
  );
};

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

/**
 * Markdown 渲染组件 — 面向长文技术阅读优化（稳定章节锚点、高对比可复制代码块、架构图放大、宽表滚动）
 */
const MarkdownRenderer = ({ content, className = '' }: MarkdownRendererProps) => {
  const nextSlug = createHeadingSlugger();

  return (
    <div className={cn(styles['markdown-content'], className, 'font-article')}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: ServerPre,
          code: ({
            node: _node,
            className: codeClassName,
            children,
            ...props
          }: ComponentProps<'code'> & { node?: MarkdownAstNode }) => {
            void _node;
            const match = /language-([^\s]+)/.exec(codeClassName || '');
            return match ? (
              <code className={codeClassName} {...props}>
                {children}
              </code>
            ) : (
              <code className={styles['inline-code']} {...props}>
                {children}
              </code>
            );
          },
          h2: ({
            node: _node,
            children,
            className: headingClass,
            ...props
          }: ComponentProps<'h2'> & { node?: MarkdownAstNode }) => {
            void _node;
            const text = extractReactText(children).trim();
            const id = nextSlug(text);
            return (
              <h2 id={id} className={cn(styles.headingWithAnchor, headingClass)} {...props}>
                <span>{children}</span>
                <a
                  href={`#${id}`}
                  aria-label={`定位到章节：${text}`}
                  className={styles.headingAnchor}
                >
                  <Link2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </h2>
            );
          },
          h3: ({
            node: _node,
            children,
            className: headingClass,
            ...props
          }: ComponentProps<'h3'> & { node?: MarkdownAstNode }) => {
            void _node;
            const text = extractReactText(children).trim();
            const id = nextSlug(text);
            return (
              <h3 id={id} className={cn(styles.headingWithAnchor, headingClass)} {...props}>
                <span>{children}</span>
                <a
                  href={`#${id}`}
                  aria-label={`定位到小节：${text}`}
                  className={styles.headingAnchor}
                >
                  <Link2 className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </h3>
            );
          },
          p: ({
            node,
            children,
            ...props
          }: ComponentProps<'p'> & { node?: MarkdownAstNode }) => {
            if (isStandaloneImageParagraph(node)) {
              return <>{children}</>;
            }
            return <p {...props}>{children}</p>;
          },
          img: CustomImage,
          table: ({
            node: _node,
            children,
            ...props
          }: ComponentProps<'table'> & { node?: MarkdownAstNode }) => {
            void _node;
            return (
              <div className={styles.tableWrapper}>
                <table {...props}>{children}</table>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
