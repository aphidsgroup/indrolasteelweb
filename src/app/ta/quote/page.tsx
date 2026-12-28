import type { Metadata } from 'next';
import { QuoteView } from '@/components/pages/QuoteView';

export const metadata: Metadata = {
  title: "Get Today's Price | Request a TMT Steel Quote",
  description: 'Request a direct quotation for Indrola Fe500, Fe500D, Fe550, or Fe550D TMT bars from Coimbatore.',
  alternates: { canonical: '/ta/quote', languages: { 'en-IN': '/quote', 'ta-IN': '/ta/quote' } },
};

export default function Page() {
  return <QuoteView locale="ta" />;
}
