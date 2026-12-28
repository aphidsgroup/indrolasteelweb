import type { Metadata } from 'next';
import { SpecsView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Technical Specifications | IS 1786 Weight & Chemistry Tables',
  description: 'Verified chemical composition, mechanical properties, and nominal weight & tolerance tables for 6 mm to 25 mm TMT bars.',
  alternates: {
    canonical: '/ta/specifications',
    languages: { 'en-IN': '/specifications', 'ta-IN': '/ta/specifications' },
  },
};

export default function Page() {
  return <SpecsView locale="ta" />;
}
