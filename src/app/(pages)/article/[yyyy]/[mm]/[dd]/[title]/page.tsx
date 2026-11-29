import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import prisma from '@/lib/db';
import ArticleLayoutShell from '@/components/ArticleLayoutShell';
import ArticleToc from '@/components/ArticleToc';
import BackToTopButton from '@/components/BackToTopButton';
import CCLicense from '@/components/CCLicense';
import Comment from '@/components/Comment';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import {
  buildArticleHref,
  estimateReadingStats,
  extractHeadings,
  formatArticleUtcDate,
} from '@/utils/articleContent';

export async function generateStaticParams() {
  const articles = await prisma.article.findMany({
    where: { status: 'publish' },
    select: { title: true, createdAt: true, slug: true },
  });

  return articles.flatMap((article) => {
    if (!article.createdAt || !article.title || !article.slug) return [];
    const d = new Date(article.createdAt);
    const yyyy = d.getUTCFullYear().toString();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    return [{ yyyy, mm, dd, title: article.slug }];
  });
}

// 动态生成 metadata（全静态构建期解析）
export async function generateMetadata({
  params,
}: {
  params: Promise<{ yyyy: string; mm: string; dd: string; title: string }>;
}): Promise<import('next').Metadata> {
  const p = await params;
  const yearNum = Number(p.yyyy);
  const monthNum = Number(p.mm);
  const dayNum = Number(p.dd);
  const decodedTitle = decodeURIComponent(p.title);

  if (!Number.isInteger(yearNum) || !Number.isInteger(monthNum) || !Number.isInteger(dayNum)) {
    return {
      title: '文章未找到 - 修行码农',
    };
  }

  const dayStart = new Date(Date.UTC(yearNum, monthNum - 1, dayNum, 0, 0, 0));
  const dayEnd = new Date(Date.UTC(yearNum, monthNum - 1, dayNum + 1, 0, 0, 0));

  const titleMatched = await prisma.article.findMany({
    where: { status: 'publish', createdAt: { gte: dayStart, lt: dayEnd } },
    select: { id: true, title: true, description: true, createdAt: true, slug: true, status: true },
  });

  const article = titleMatched.find((item) => {
    if (!item.title || !item.createdAt || !item.slug) return false;
    const d = new Date(item.createdAt);
    return (
      item.slug === decodedTitle &&
      d.getUTCFullYear() === yearNum &&
      d.getUTCMonth() + 1 === monthNum &&
      d.getUTCDate() === dayNum
    );
  });

  if (!article) {
    return {
      title: '文章未找到 - 修行码农',
    };
  }

  return {
    title: `${article.title} - 修行码农`,
    description: article.description || `阅读文章：${article.title}`,
    openGraph: {
      title: article.title,
      description: article.description || `阅读文章：${article.title}`,
      type: 'article',
      publishedTime: article.createdAt?.toISOString(),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ yyyy: string; mm: string; dd: string; title: string }>;
}) {
  const p = await params;
  const yearNum = Number(p.yyyy);
  const monthNum = Number(p.mm);
  const dayNum = Number(p.dd);
  const decodedTitle = decodeURIComponent(p.title);

  if (!Number.isInteger(yearNum) || !Number.isInteger(monthNum) || !Number.isInteger(dayNum)) {
    return notFound();
  }
  if (yearNum < 1970 || monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) {
    return notFound();
  }

  const dayStart = new Date(Date.UTC(yearNum, monthNum - 1, dayNum, 0, 0, 0));
  const dayEnd = new Date(Date.UTC(yearNum, monthNum - 1, dayNum + 1, 0, 0, 0));

  const titleMatched = await prisma.article.findMany({
    where: { status: 'publish', createdAt: { gte: dayStart, lt: dayEnd } },
  });

  const article = titleMatched.find((item) => {
    if (!item.title || !item.createdAt || !item.slug) return false;
    const d = new Date(item.createdAt);
    return (
      item.slug === decodedTitle &&
      d.getUTCFullYear() === yearNum &&
      d.getUTCMonth() + 1 === monthNum &&
      d.getUTCDate() === dayNum
    );
  });

  if (!article) {
    return notFound();
  }

  if (!article.content || !article.content.trim()) {
    throw new Error(`文章内容为空，无法渲染: id=${article.id}`);
  }

  const trimmedCategory = article.category?.trim() || '';
  const trimmedDescription = article.description?.trim() || '';

  const [prevArticle, nextArticle, relatedArticles] = await Promise.all([
    article.createdAt
      ? prisma.article.findFirst({
          where: {
            status: 'publish',
            id: { not: article.id },
            createdAt: { lt: article.createdAt },
            slug: { not: null },
          },
          orderBy: { createdAt: 'desc' },
          select: { id: true, title: true, slug: true, createdAt: true },
        })
      : Promise.resolve(null),
    article.createdAt
      ? prisma.article.findFirst({
          where: {
            status: 'publish',
            id: { not: article.id },
            createdAt: { gt: article.createdAt },
            slug: { not: null },
          },
          orderBy: { createdAt: 'asc' },
          select: { id: true, title: true, slug: true, createdAt: true },
        })
      : Promise.resolve(null),
    trimmedCategory
      ? prisma.article.findMany({
          where: {
            status: 'publish',
            category: trimmedCategory,
            id: { not: article.id },
            slug: { not: null },
          },
          orderBy: { createdAt: 'desc' },
          take: 3,
          select: { id: true, title: true, slug: true, createdAt: true },
        })
      : Promise.resolve([]),
  ]);

  const utcDate = formatArticleUtcDate(article.createdAt);
  const headings = extractHeadings(article.content);
  const hasToc = headings.length >= 2;
  const readingStats = estimateReadingStats(article.content);

  const baseUrl = (process.env.NEXT_PUBLIC_DOMAIN || 'https://michael-j.net').replace(/\/$/, '');
  const articleUrl = `${baseUrl}/article/${p.yyyy}/${p.mm}/${p.dd}/${p.title}`;

  return (
    <div className="mx-auto w-full max-w-[960px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <ArticleLayoutShell headings={headings}>
        <article className="min-w-0 w-full">
          <header className="pb-6 sm:pb-8 mb-8 border-b border-border">
            <h1 className="title-1 mb-4">{article.title}</h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-secondary-text">
              {utcDate && (
                <time
                  dateTime={article.createdAt?.toISOString()}
                  className="font-mono tabular-nums"
                >
                  {utcDate}
                </time>
              )}

              {utcDate && trimmedCategory && (
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
              )}

              {trimmedCategory && (
                <Link
                  href={`/categories/${encodeURIComponent(trimmedCategory)}`}
                  className="inline-flex min-h-[32px] items-center rounded-full border border-border bg-surface/65 px-3 py-0.5 font-ui text-xs sm:text-sm text-secondary-text transition-colors hover:border-link/40 hover:bg-surface hover:text-link"
                >
                  {trimmedCategory}
                </Link>
              )}

              <span aria-hidden="true" className="text-border">
                ·
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <BookOpen className="size-3.5 opacity-75" strokeWidth={1.75} aria-hidden="true" />
                <span>约 {readingStats.minutes} 分钟</span>
              </span>
            </div>

            {trimmedDescription && (
              <p className="mt-5 font-body text-base sm:text-[17px] leading-relaxed text-secondary-text">
                {trimmedDescription}
              </p>
            )}
          </header>

          {hasToc && <ArticleToc headings={headings} variant="mobile" />}

          <div className="mb-10 sm:mb-12">
            <MarkdownRenderer content={article.content} />
          </div>

          <CCLicense articleUrl={articleUrl} />

          <nav
            aria-label="继续阅读"
            className="mt-10 sm:mt-12 pt-8 border-t border-border space-y-8"
          >
            {(prevArticle?.slug || nextArticle?.slug) && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                <div>
                  {prevArticle?.slug && (
                    <Link
                      href={buildArticleHref(prevArticle.createdAt, prevArticle.slug)}
                      className="group flex h-full flex-col justify-between rounded-lg border border-border/80 bg-surface/40 p-4 transition-colors hover:border-link/40 hover:bg-surface"
                    >
                      <span className="inline-flex items-center gap-1.5 font-ui text-xs text-secondary-text">
                        <ArrowLeft className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>上一篇</span>
                      </span>
                      <span className="mt-2 font-heading text-base font-semibold leading-snug text-primary-text transition-colors group-hover:text-link line-clamp-2">
                        {prevArticle.title}
                      </span>
                    </Link>
                  )}
                </div>

                <div>
                  {nextArticle?.slug && (
                    <Link
                      href={buildArticleHref(nextArticle.createdAt, nextArticle.slug)}
                      className="group flex h-full flex-col justify-between rounded-lg border border-border/80 bg-surface/40 p-4 text-left sm:text-right transition-colors hover:border-link/40 hover:bg-surface"
                    >
                      <span className="inline-flex items-center gap-1.5 sm:justify-end font-ui text-xs text-secondary-text">
                        <span>下一篇</span>
                        <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="mt-2 font-heading text-base font-semibold leading-snug text-primary-text transition-colors group-hover:text-link line-clamp-2">
                        {nextArticle.title}
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            )}

            {relatedArticles.length > 0 && (
              <div>
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <h2 className="font-heading text-base sm:text-lg font-semibold text-primary-text">
                    同分类延伸阅读 · {trimmedCategory}
                  </h2>
                  <Link
                    href={`/categories/${encodeURIComponent(trimmedCategory)}`}
                    className="inline-flex items-center gap-1 font-ui text-xs sm:text-sm text-link transition-colors hover:text-link-hover hover:underline"
                  >
                    <span>查看全部</span>
                    <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
                <ul className="divide-y divide-border border-y border-border">
                  {relatedArticles.map((item) => {
                    if (!item.slug) return null;
                    const itemDate = formatArticleUtcDate(item.createdAt);
                    return (
                      <li key={item.id}>
                        <Link
                          href={buildArticleHref(item.createdAt, item.slug)}
                          className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 transition-colors"
                        >
                          <span className="font-heading text-sm sm:text-base font-medium text-primary-text transition-colors group-hover:text-link">
                            {item.title}
                          </span>
                          {itemDate && (
                            <time
                              dateTime={item.createdAt?.toISOString()}
                              className="font-mono text-xs tabular-nums text-secondary-text"
                            >
                              {itemDate}
                            </time>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-2.5 font-ui text-sm text-secondary-text transition-colors hover:bg-surface hover:text-link"
              >
                <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
                <span>返回文章列表</span>
              </Link>
              <BackToTopButton />
            </div>
          </nav>

          <section
            aria-labelledby="comments-heading"
            className="mt-10 sm:mt-12 pt-8 border-t border-border"
          >
            <h2 id="comments-heading" className="title-3 mb-4 sm:mb-6">
              评论
            </h2>
            <Comment title={article.title} />
          </section>
        </article>
      </ArticleLayoutShell>
    </div>
  );
}
