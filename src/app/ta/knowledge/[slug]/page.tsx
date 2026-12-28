import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ARTICLES, getArticleBySlug } from '@/data/articles';
import { COMPANY } from '@/data/company';
import { ArticleDetailView } from '@/components/pages/InnerViews';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.titleTa,
    description: article.summaryTa,
    alternates: {
      canonical: `/ta/knowledge/${article.slug}`,
      languages: {
        'en-IN': `/knowledge/${article.slug}`,
        'ta-IN': `/ta/knowledge/${article.slug}`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.titleEn,
    description: article.summaryEn,
    datePublished: article.publishedDate,
    author: { '@type': 'Organization', name: COMPANY.legalName },
    publisher: { '@type': 'Organization', name: COMPANY.legalName },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleDetailView locale="ta" article={article} />
    </>
  );
}
