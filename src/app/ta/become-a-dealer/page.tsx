import type { Metadata } from 'next';
import { DealersView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Become an Indrola TMT Dealer | Partnership Enquiry',
  description: 'Apply to become an authorised Indrola Steel dealer across Tamil Nadu and South India.',
  alternates: {
    canonical: '/ta/become-a-dealer',
    languages: { 'en-IN': '/become-a-dealer', 'ta-IN': '/ta/become-a-dealer' },
  },
};

export default function Page() {
  return <DealersView locale="ta" isBecome />;
}
