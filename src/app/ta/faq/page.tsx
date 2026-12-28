import type { Metadata } from 'next';
import { FaqView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Indrola TMT Bars',
  description: 'Answers on TMT grades, diameters, BIS licence verification, quotes, and calculator usage.',
  alternates: {
    canonical: '/ta/faq',
    languages: { 'en-IN': '/faq', 'ta-IN': '/ta/faq' },
  },
};

export default function Page() {
  return <FaqView locale="ta" />;
}
