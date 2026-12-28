import type { Metadata } from 'next';
import { DownloadsView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Downloads & Technical Documentation | Indrola Steel',
  description: 'Request specification sheets, sample MTCs, and BIS licence verification documentation.',
  alternates: {
    canonical: '/downloads',
    languages: { 'en-IN': '/downloads', 'ta-IN': '/ta/downloads' },
  },
};

export default function Page() {
  return <DownloadsView locale="en" />;
}
