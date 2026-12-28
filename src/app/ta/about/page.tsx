import type { Metadata } from 'next';
import { AboutView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'About Indrola Steel | Rolling Mills Since 2003 — Coimbatore',
  description: 'Indrola Steel Rolling Mills India Private Limited (CIN U27104TZ2003PTC010554) incorporated in Idigarai, Coimbatore on 16 April 2003.',
  alternates: {
    canonical: '/ta/about',
    languages: { 'en-IN': '/about', 'ta-IN': '/ta/about' },
  },
};

export default function Page() {
  return <AboutView locale="ta" />;
}
