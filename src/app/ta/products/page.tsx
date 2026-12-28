import type { Metadata } from 'next';
import { ProductsOverviewView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'TMT Bars Overview | Fe500, Fe500D, Fe550 & Fe550D',
  description: 'Complete Indrola TMT reinforcement bar range from 6 mm to 25 mm aligned to IS 1786:2008.',
  alternates: {
    canonical: '/ta/products',
    languages: { 'en-IN': '/products', 'ta-IN': '/ta/products' },
  },
};

export default function Page() {
  return <ProductsOverviewView locale="ta" />;
}
