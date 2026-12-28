'use client';

import { useSearchParams } from 'next/navigation';
import { EnquiryForm } from '@/components/EnquiryForm';
import type { Locale } from '@/lib/i18n';

const GRADE_MAP: Record<string, string> = {
  fe500: 'Fe500',
  fe500d: 'Fe500D',
  fe550: 'Fe550',
  fe550d: 'Fe550D',
};

export function QuoteClientView({ locale }: { locale: Locale }) {
  const sp = useSearchParams();
  const gradeParam = (sp.get('grade') || '').toLowerCase();
  const defaultGrade = GRADE_MAP[gradeParam] || 'Fe550D';
  const defaultQty = sp.get('qty') || '';
  const defaultDiameters = (sp.get('diameters') || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const defaultNotes = sp.get('notes') || '';

  return (
    <EnquiryForm
      locale={locale}
      type="quote"
      defaultGrade={defaultGrade}
      defaultQty={defaultQty}
      defaultDiameters={defaultDiameters}
      defaultNotes={defaultNotes}
    />
  );
}
