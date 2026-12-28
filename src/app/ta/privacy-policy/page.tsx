import type { Metadata } from 'next';
import { LegalView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Privacy Policy | Indrola Steel',
  description: 'Privacy Policy for Indrola Steel Rolling Mills India Private Limited.',
  alternates: {
    canonical: '/ta/privacy-policy',
    languages: { 'en-IN': '/privacy-policy', 'ta-IN': '/ta/privacy-policy' },
  },
};

export default function Page() {
  return <LegalView locale="ta" kind="privacy" />;
}
