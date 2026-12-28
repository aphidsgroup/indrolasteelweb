import type { Metadata } from 'next';
import { CalculatorView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'TMT Steel Weight Calculator (6mm–25mm) | IS 1786 Nominal',
  description: 'Free multi-row steel bar weight calculator using IS 1786 nominal weights and D²/162 approximation.',
  alternates: {
    canonical: '/ta/calculator',
    languages: { 'en-IN': '/calculator', 'ta-IN': '/ta/calculator' },
  },
};

export default function Page() {
  return <CalculatorView locale="ta" />;
}
