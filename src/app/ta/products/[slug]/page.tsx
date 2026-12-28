import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCT_GRADES, getGradeBySlug, COMPANY } from '@/data/company';
import { GradeDetailView } from '@/components/pages/InnerViews';
import { getSiteUrl } from '@/lib/utils';

export function generateStaticParams() {
  return PRODUCT_GRADES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const grade = getGradeBySlug(slug);
  if (!grade) return {};
  return {
    title: `${grade.name} TMT Bars | Specifications & Weight Chart`,
    description: grade.summaryEn,
    alternates: {
      canonical: `/ta/products/${grade.slug}`,
      languages: {
        'en-IN': `/products/${grade.slug}`,
        'ta-IN': `/ta/products/${grade.slug}`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const grade = getGradeBySlug(slug);
  if (!grade) notFound();
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${grade.name} TMT Reinforcement Bars`,
    brand: { '@type': 'Brand', name: COMPANY.brandName },
    material: 'Thermo-Mechanically Treated Steel (IS 1786:2008)',
    url: `${siteUrl}/products/${grade.slug}`,
    description: grade.summaryEn,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Yield Stress Min (IS 1786)', value: `${grade.mechanical.yieldMinBis} N/mm²` },
      { '@type': 'PropertyValue', name: 'Tensile Strength Min (IS 1786)', value: `${grade.mechanical.tensileMinBis} N/mm²` },
      { '@type': 'PropertyValue', name: 'Elongation Min', value: `${grade.mechanical.elongationMinBis}%` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GradeDetailView locale="ta" grade={grade} />
    </>
  );
}
