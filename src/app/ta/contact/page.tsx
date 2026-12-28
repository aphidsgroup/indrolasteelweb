import type { Metadata } from 'next';
import { ContactView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Contact Us | Indrola Steel Idigarai, Coimbatore',
  description: 'Contact Indrola Steel Rolling Mills at #28, Maniyakaranpalayam, Idigarai, Coimbatore – 641 022.',
  alternates: {
    canonical: '/ta/contact',
    languages: { 'en-IN': '/contact', 'ta-IN': '/ta/contact' },
  },
};

export default function Page() {
  return <ContactView locale="ta" />;
}
