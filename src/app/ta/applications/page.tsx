import type { Metadata } from 'next';
import { ApplicationsView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Construction Applications | Residential, Commercial & Industrial',
  description: 'Typical RCC applications for Fe500, Fe500D, Fe550, and Fe550D TMT bars in Tamil Nadu.',
  alternates: {
    canonical: '/ta/applications',
    languages: { 'en-IN': '/applications', 'ta-IN': '/ta/applications' },
  },
};

export default function Page() {
  return <ApplicationsView locale="ta" />;
}
