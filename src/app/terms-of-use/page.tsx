import type { Metadata } from 'next';
import { LegalView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Terms of Use | Indrola Steel',
  description: 'Terms of Use for Indrola Steel website, technical tables, and weight calculator.',
  alternates: {
    canonical: '/terms-of-use',
    languages: { 'en-IN': '/terms-of-use', 'ta-IN': '/ta/terms-of-use' },
  },
};

export default function Page() {
  return <LegalView locale="en" kind="terms" />;
}
