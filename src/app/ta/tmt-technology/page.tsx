import type { Metadata } from 'next';
import { TmtTechnologyView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'TMT Technology | Quenching, Self-Tempering & Cooling Bed',
  description: 'Learn how thermo-mechanical treatment creates a tempered martensite outer rim and ductile ferrite-pearlite inner core.',
  alternates: {
    canonical: '/ta/tmt-technology',
    languages: { 'en-IN': '/tmt-technology', 'ta-IN': '/ta/tmt-technology' },
  },
};

export default function Page() {
  return <TmtTechnologyView locale="ta" />;
}
