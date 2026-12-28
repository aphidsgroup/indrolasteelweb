import Link from 'next/link';
import { Phone, FileText } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { UI_COPY, localizePath, type Locale } from '@/lib/i18n';

export function MobileActionBar({ locale }: { locale: Locale }) {
  const t = UI_COPY[locale];

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#141917] border-t border-white/15 grid no-print"
      style={{ gridTemplateColumns: '1fr 1.35fr' }}
    >
      <a
        href={COMPANY.phoneHref}
        className="flex items-center justify-center gap-2 py-3.5 text-[13px] font-semibold text-white hover:bg-[#1E2623] border-r border-white/12"
      >
        <Phone className="w-4 h-4 text-[#F8CE03]" />
        <span>{locale === 'ta' ? 'அழைக்க' : 'Call'}</span>
      </a>
      <Link
        href={localizePath('/quote', locale)}
        className="flex items-center justify-center gap-2 py-3.5 text-[13px] font-bold bg-[#F8CE03] text-[#141917]"
      >
        <FileText className="w-4 h-4" />
        <span>{t.ctaQuote}</span>
      </Link>
    </div>
  );
}
