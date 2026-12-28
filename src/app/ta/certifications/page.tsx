import type { Metadata } from 'next';
import { CertificationsView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Certifications & BIS Licence Verification | CM/L 0006545274',
  description: 'Transparent BIS licence reference CM/L - 0006545274 and instructions to verify live validity on BIS Care.',
  alternates: {
    canonical: '/ta/certifications',
    languages: { 'en-IN': '/certifications', 'ta-IN': '/ta/certifications' },
  },
};

export default function Page() {
  return <CertificationsView locale="ta" />;
}
