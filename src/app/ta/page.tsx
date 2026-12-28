import type { Metadata } from 'next';
import { HomePage } from '@/components/pages/HomePage';

export const metadata: Metadata = {
  title: 'இன்ட்ரோலா ஸ்டீல் | Fe550D, Fe500D, Fe550 & Fe500 TMT கம்பிகள் — கோயம்புத்தூர்',
  description: '2003 முதல் கோயம்புத்தூர் இடிகரையில் தயாரிக்கப்படும் IS 1786:2008 TMT எஃகுக் கம்பிகள்.',
  alternates: { canonical: '/ta', languages: { 'en-IN': '/', 'ta-IN': '/ta' } },
};

export default function TamilHomePage() {
  return <HomePage locale="ta" />;
}
