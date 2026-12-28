import type { Metadata } from 'next';
import { ManufacturingView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Manufacturing Infrastructure | Melting, Rolling & CNC Ribbing',
  description: 'Explore Indrola Steel melting, rolling, CNC rib cutting, controlled cooling, and laboratory quality testing facilities.',
  alternates: {
    canonical: '/ta/manufacturing',
    languages: { 'en-IN': '/manufacturing', 'ta-IN': '/ta/manufacturing' },
  },
};

export default function Page() {
  return <ManufacturingView locale="ta" />;
}
