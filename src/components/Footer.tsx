import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowUpRight, Instagram, Facebook } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { UI_COPY, localizePath, type Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const t = UI_COPY[locale];

  return (
    <footer className="bg-[#0B2615] text-white rib-stripe-subtle border-t border-white/10 pb-20 lg:pb-0">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={localizePath('/', locale)} className="inline-flex items-center gap-3">
              <img
                src="/brand/indrola-logo.png"
                alt="INDROLA TMT Bars logo"
                className="h-12 w-auto object-contain"
                width={120}
                height={56}
              />
            </Link>
            <p className="text-[14px] leading-relaxed text-[#C9D3CC] max-w-sm">
              {t.footerTagline}
            </p>
            <div className="pt-1 space-y-1 text-[12px] text-[#9FB0A5] tabular-nums">
              <p>CIN: {COMPANY.cin}</p>
              <p>Published BIS Ref: {COMPANY.bisLicenceRef} (IS 1786:2008)</p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {COMPANY.social.instagram && (
                <a
                  href={COMPANY.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Indrola TMT Instagram"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#F8CE03] hover:text-[#F8CE03] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {COMPANY.social.facebook && (
                <a
                  href={COMPANY.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Indrola TMT Facebook"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#F8CE03] hover:text-[#F8CE03] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F8CE03] mb-4">
              {locale === 'ta' ? 'தயாரிப்புகள்' : 'Products'}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#D5DDD8]">
              <li><Link href={localizePath('/products', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'அனைத்து தரங்கள்' : 'Products Overview'}</Link></li>
              <li><Link href={localizePath('/products/fe550d', locale)} className="hover:text-[#F8CE03] transition-colors">INDROLA Fe550D</Link></li>
              <li><Link href={localizePath('/products/fe500d', locale)} className="hover:text-[#F8CE03] transition-colors">INDROLA Fe500D</Link></li>
              <li><Link href={localizePath('/products/fe550', locale)} className="hover:text-[#F8CE03] transition-colors">INDROLA Fe550</Link></li>
              <li><Link href={localizePath('/products/fe500', locale)} className="hover:text-[#F8CE03] transition-colors">INDROLA Fe500</Link></li>
              <li><Link href={localizePath('/products/compare', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'தர ஒப்பீடு' : 'Compare Grades'}</Link></li>
              <li><Link href={localizePath('/specifications', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'தொழில்நுட்ப விவரங்கள்' : 'Technical Specs'}</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F8CE03] mb-4">
              {locale === 'ta' ? 'நிறுவனம்' : 'Company'}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#D5DDD8]">
              <li><Link href={localizePath('/about', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'எங்களைப் பற்றி' : 'About Indrola'}</Link></li>
              <li><Link href={localizePath('/manufacturing', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'உற்பத்தி வசதி' : 'Manufacturing'}</Link></li>
              <li><Link href={localizePath('/tmt-technology', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'TMT தொழில்நுட்பம்' : 'TMT Technology'}</Link></li>
              <li><Link href={localizePath('/quality', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'தர உறுதிப்பாடு' : 'Quality Assurance'}</Link></li>
              <li><Link href={localizePath('/certifications', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'சான்றிதழ்கள்' : 'Certifications'}</Link></li>
              <li><Link href={localizePath('/applications', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'பயன்பாடுகள்' : 'Applications'}</Link></li>
              <li><Link href={localizePath('/careers', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'வேலைவாய்ப்புகள்' : 'Careers'}</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F8CE03] mb-4">
              {locale === 'ta' ? 'கருவிகள் & வழிகாட்டிகள்' : 'Tools & Resources'}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#D5DDD8]">
              <li><Link href={localizePath('/calculator', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'எடை கணக்கீட்டாளர்' : 'Steel Weight Calculator'}</Link></li>
              <li><Link href={localizePath('/knowledge', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'தகவல் மையம்' : 'Knowledge Centre'}</Link></li>
              <li><Link href={localizePath('/faq', locale)} className="hover:text-[#F8CE03] transition-colors">FAQ</Link></li>
              <li><Link href={localizePath('/dealers', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'முகவர் தேடுக' : 'Find a Dealer'}</Link></li>
              <li><Link href={localizePath('/become-a-dealer', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'முகவராக இணைய' : 'Become a Dealer'}</Link></li>
              <li><Link href={localizePath('/gallery', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'படத்தொகுப்பு' : 'Gallery'}</Link></li>
              <li><Link href={localizePath('/downloads', locale)} className="hover:text-[#F8CE03] transition-colors">{locale === 'ta' ? 'தரவிறக்கங்கள்' : 'Downloads'}</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F8CE03]">
              {locale === 'ta' ? 'தொடர்பு முகவரி' : 'Plant & Sales'}
            </h3>
            <div className="space-y-3 text-[13.5px] text-[#D5DDD8]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F8CE03] shrink-0 mt-0.5" />
                <span>{COMPANY.fullAddress}</span>
              </p>
              <a href={COMPANY.phoneHref} className="flex items-center gap-2.5 hover:text-[#F8CE03] transition-colors tabular-nums">
                <Phone className="w-4 h-4 text-[#F8CE03] shrink-0" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 hover:text-[#F8CE03] transition-colors break-all">
                <Mail className="w-4 h-4 text-[#F8CE03] shrink-0" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
            <Link
              href={localizePath('/quote', locale)}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#141917] bg-[#F8CE03] hover:bg-[#F5AE08] px-4 py-2 transition-colors rib-chamfer-tr"
            >
              {t.ctaTodayPrice}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-[#9FB0A5]">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. {locale === 'ta' ? 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.' : 'All rights reserved.'}
          </p>
          <div className="flex items-center gap-6">
            <Link href={localizePath('/privacy-policy', locale)} className="hover:text-white transition-colors">
              {locale === 'ta' ? 'தனியுரிமைக் கொள்கை' : 'Privacy Policy'}
            </Link>
            <Link href={localizePath('/terms-of-use', locale)} className="hover:text-white transition-colors">
              {locale === 'ta' ? 'பயன்பாட்டு விதிமுறைகள்' : 'Terms of Use'}
            </Link>
            <Link href={localizePath('/contact', locale)} className="hover:text-white transition-colors">
              {locale === 'ta' ? 'தொடர்பு கொள்க' : 'Contact'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
