import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/utils';
import { PRODUCT_GRADES } from '@/data/company';
import { ARTICLES } from '@/data/articles';

const STATIC_PATHS = [
  '/',
  '/about',
  '/manufacturing',
  '/tmt-technology',
  '/products',
  '/products/compare',
  '/specifications',
  '/quality',
  '/certifications',
  '/applications',
  '/calculator',
  '/dealers',
  '/become-a-dealer',
  '/knowledge',
  '/faq',
  '/gallery',
  '/downloads',
  '/careers',
  '/contact',
  '/quote',
  '/privacy-policy',
  '/terms-of-use',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();
  const allPaths = [
    ...STATIC_PATHS,
    ...PRODUCT_GRADES.map((g) => `/products/${g.slug}`),
    ...ARTICLES.map((a) => `/knowledge/${a.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const p of allPaths) {
    const enUrl = `${base}${p === '/' ? '' : p}`;
    const taUrl = `${base}/ta${p === '/' ? '' : p}`;
    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: p === '/' ? 'weekly' : 'monthly',
      priority: p === '/' ? 1.0 : p.startsWith('/products') || p === '/calculator' ? 0.9 : 0.7,
      alternates: { languages: { 'en-IN': enUrl, 'ta-IN': taUrl } },
    });
    entries.push({
      url: taUrl,
      lastModified: now,
      changeFrequency: p === '/' ? 'weekly' : 'monthly',
      priority: p === '/' ? 0.9 : 0.6,
      alternates: { languages: { 'en-IN': enUrl, 'ta-IN': taUrl } },
    });
  }
  return entries;
}
