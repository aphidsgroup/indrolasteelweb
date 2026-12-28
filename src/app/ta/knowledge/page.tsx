import type { Metadata } from 'next';
import { KnowledgeIndexView } from '@/components/pages/InnerViews';

export const metadata: Metadata = {
  title: 'Knowledge Centre | TMT Steel Guides & Engineering Notes',
  description: '12 original English and Tamil guides on IS 1786, bar weight calculation, grade selection, MTCs, and site storage.',
  alternates: {
    canonical: '/ta/knowledge',
    languages: { 'en-IN': '/knowledge', 'ta-IN': '/ta/knowledge' },
  },
};

export default function Page() {
  return <KnowledgeIndexView locale="ta" />;
}
