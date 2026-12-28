import type { Metadata } from 'next';
import { GalleryView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Gallery | Indrola Steel Visual Library',
  description: 'Product, manufacturing process, testing lab, and construction application visual library.',
  alternates: {
    canonical: '/ta/gallery',
    languages: { 'en-IN': '/gallery', 'ta-IN': '/ta/gallery' },
  },
};

export default function Page() {
  return <GalleryView locale="ta" />;
}
