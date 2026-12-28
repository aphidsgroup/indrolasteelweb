import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { localizePath, type Locale } from '@/lib/i18n';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  locale,
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#102218] text-white pt-[112px] pb-14 md:pb-20 overflow-hidden rib-stripe-subtle">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt || title}
            className="absolute inset-0 w-full h-full object-cover opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1710]/96 via-[#0E2016]/86 to-[#0E2016]/68" />
        </>
      )}
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[12px] text-[#B8C0C5]">
          <Link href={localizePath('/', locale)} className="hover:text-[#F8CE03] transition-colors">
            {locale === 'ta' ? 'முகப்பு' : 'Home'}
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              {crumb.href ? (
                <Link href={localizePath(crumb.href, locale)} className="hover:text-[#F8CE03] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#F8CE03] font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#F8CE03] mb-4">
            {eyebrow}
          </p>
          <h1 className="font-display text-[40px] sm:text-[52px] lg:text-[64px] font-bold leading-[0.98] tracking-[-0.02em] uppercase">
            {title}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[17px] leading-relaxed text-[#D0D9D3] max-w-2xl">
            {description}
          </p>
        </div>
      </div>
      {/* Signature Diagonal Rib Bottom Edge */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F8CE03] via-[#2F5E2B] to-transparent" />
    </section>
  );
}
