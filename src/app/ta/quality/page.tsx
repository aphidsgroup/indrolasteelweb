import type { Metadata } from 'next';
import { QualityView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Quality Assurance & Testing Lab | Indrola Steel',
  description: 'In-house chemical analysis, yield stress, tensile strength, elongation, bend, and re-bend testing protocol.',
  alternates: {
    canonical: '/ta/quality',
    languages: { 'en-IN': '/quality', 'ta-IN': '/ta/quality' },
  },
};

export default function Page() {
  return <QualityView locale="ta" />;
}
