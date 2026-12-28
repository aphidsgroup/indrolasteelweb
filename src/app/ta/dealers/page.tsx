import type { Metadata } from 'next';
import { DealersView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Find a Dealer Near You | Indrola TMT Coimbatore & Tamil Nadu',
  description: 'Request an active Indrola TMT supply partner near your district or PIN code in Tamil Nadu.',
  alternates: {
    canonical: '/ta/dealers',
    languages: { 'en-IN': '/dealers', 'ta-IN': '/ta/dealers' },
  },
};

export default function Page() {
  return <DealersView locale="ta" />;
}
