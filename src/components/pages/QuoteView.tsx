import { Suspense } from 'react';
import { Phone, Mail, Clock } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { PageHero } from '@/components/PageHero';
import { QuoteClientView } from './QuoteClientView';
import { COMPANY } from '@/data/company';
import type { Locale } from '@/lib/i18n';

export function QuoteView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow={locale === 'ta' ? 'இன்றைய விலை அறிய' : "Get Today's Price"}
        title={locale === 'ta' ? 'விலைப் பட்டியல் கோரிக்கை' : 'Request a Quote'}
        description={
          locale === 'ta'
            ? 'உங்களுக்குத் தேவையான தரம், அளவுகள் மற்றும் விநியோக இடத்தைக் குறிப்பிடவும்.'
            : 'Share your required grade, bar diameters, approximate metric tonnes, and delivery location for a direct quotation from our Coimbatore desk.'
        }
        breadcrumbs={[{ label: locale === 'ta' ? 'விலைப் பட்டியல்' : 'Request a Quote' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <Suspense fallback={<div className="bg-white border border-[#CBD3CC] p-8 text-[#4B5650]">Loading quotation form…</div>}>
            <QuoteClientView locale={locale} />
          </Suspense>
        </div>
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-[#103D20] text-white p-7 space-y-4">
            <h2 className="font-display text-[26px] font-bold uppercase text-[#F8CE03]">
              Direct Desk Contact
            </h2>
            <p className="text-[13.5px] text-[#CBD6CE] leading-relaxed">
              Because TMT steel prices move daily with raw materials and transport distance, we quote exact current rates rather than listing stale online prices.
            </p>
            <div className="space-y-3 pt-2 text-[14px]">
              <a href={COMPANY.phoneHref} className="flex items-center gap-2.5 hover:text-[#F8CE03] tabular-nums">
                <Phone className="w-4 h-4 text-[#F8CE03]" />
                {COMPANY.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 hover:text-[#F8CE03]">
                <Mail className="w-4 h-4 text-[#F8CE03]" />
                {COMPANY.email}
              </a>
              <p className="flex items-center gap-2.5 text-[#CBD6CE]">
                <Clock className="w-4 h-4 text-[#F8CE03]" />
                Mon–Sat · Standard Business Hours
              </p>
            </div>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}
