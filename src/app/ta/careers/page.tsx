import type { Metadata } from 'next';
import { CareersView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Careers | Indrola Steel Rolling Mills Coimbatore',
  description: 'Submit an expression of interest for plant, quality, engineering, and sales roles in Coimbatore.',
  alternates: {
    canonical: '/ta/careers',
    languages: { 'en-IN': '/careers', 'ta-IN': '/ta/careers' },
  },
};

export default function Page() {
  return <CareersView locale="ta" />;
}
