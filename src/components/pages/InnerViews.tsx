import Link from 'next/link';
import {
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Check,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { PageHero } from '@/components/PageHero';
import { ProductShowcase } from '@/components/ProductShowcase';
import { GradeComparisonTable } from '@/components/GradeComparisonTable';
import { TmtCrossSection } from '@/components/TmtCrossSection';
import { SteelCalculator } from '@/components/SteelCalculator';
import { EnquiryForm } from '@/components/EnquiryForm';
import {
  COMPANY,
  DIAMETER_SPECS,
  GALLERY_ITEMS,
  PRODUCT_GRADES,
  type ProductGrade,
} from '@/data/company';
import { ARTICLES, type Article } from '@/data/articles';
import { FAQS } from '@/data/faqs';
import { localizePath, type Locale } from '@/lib/i18n';

export function AboutView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow={locale === 'ta' ? 'எங்களைப் பற்றி · 2003 முதல்' : 'Corporate Profile · Est. 2003'}
        title={locale === 'ta' ? 'இன்ட்ரோலா ஸ்டீல் ரோலிங் மில்ஸ்' : 'Indrola Steel Rolling Mills'}
        description={
          locale === 'ta'
            ? 'கோயம்புத்தூர் இடிகரையில் 16 ஏப்ரல் 2003 அன்று நிறுவப்பட்ட TMT எஃகுக் கம்பி உற்பத்தி நிறுவனம்.'
            : 'Incorporated in Coimbatore on 16 April 2003, manufacturing thermo-mechanically treated reinforcement bars for builders across Tamil Nadu and South India.'
        }
        breadcrumbs={[{ label: locale === 'ta' ? 'எங்களைப் பற்றி' : 'About Indrola' }]}
        image="/images/steel-bundles-yard.jpg"
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-6 text-[15.5px] leading-[1.75] text-[#2F3A34]">
          <h2 className="font-display text-[36px] font-bold text-[#141917] uppercase leading-tight">
            {locale === 'ta' ? 'நம்பகத்தன்மை, பொறியியல் மற்றும் கோவைப் பாரம்பரியம்' : 'Built on two decades of manufacturing discipline'}
          </h2>
          <p>
            {locale === 'ta'
              ? 'இன்ட்ரோலா ஸ்டீல் ரோலிங் மில்ஸ் இந்தியா பிரைவேட் லிமிடெட், தமிழ்நாட்டின் தொழில்துறை நகரமான கோயம்புத்தூரின் இடிகரை பகுதியில் அமைந்துள்ளது. ரயில், சாலை மற்றும் விமானப் போக்குவரத்து இணைப்புகளுடன் எமது ஆலை தமிழகம் மற்றும் தென்னிந்திய கட்டுமானத் தேவைகளுக்குப் பங்களித்து வருகிறது.'
              : 'Headquartered at #28, Maniyakaranpalayam, Idigarai, Coimbatore, Indrola Steel Rolling Mills India Private Limited (CIN: U27104TZ2003PTC010554) operates in basic iron and steel rolling with a focused portfolio of Fe500, Fe500D, Fe550, and Fe550D TMT reinforcement bars.'}
          </p>
          <p>
            {locale === 'ta'
              ? 'உருக்கும் மற்றும் உருட்டும் வசதிகள், CNC ரிப் பள்ளம் அமைப்பு மற்றும் உள் ஆய்வகப் பரிசோதனை மூலம் தரமான கம்பிகளை நியாயமான விலையில் வழங்குவதே எமது நோக்கம்.'
              : 'Backed by melting and rolling facilities, CNC rib machining, and an in-house metallurgical testing laboratory, the company prioritizes consistent chemical control, mechanical performance, and transparent dealer and customer relationships.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
            <div className="bg-white border-l-4 border-[#2F5E2B] border border-[#D4DBD5] p-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2F5E2B]">
                {locale === 'ta' ? 'நோக்கம் (Mission)' : 'Mission'}
              </h3>
              <p className="mt-2 text-[14.5px] text-[#141917]">
                {locale === 'ta'
                  ? 'நேர்மை, குழுப் பணி மற்றும் புதுமை மூலம் வாடிக்கையாளர் எதிர்பார்ப்புகளை மிஞ்சும் தரமான TMT கம்பிகளைத் தயாரிப்பது.'
                  : 'Driven by integrity, teamwork, and innovation to manufacture quality TMT reinforcement bars that consistently meet and exceed customer expectations.'}
              </p>
            </div>
            <div className="bg-white border-l-4 border-[#F8CE03] border border-[#D4DBD5] p-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#103D20]">
                {locale === 'ta' ? 'தொலைநோக்கு (Vision)' : 'Vision'}
              </h3>
              <p className="mt-2 text-[14.5px] text-[#141917]">
                {locale === 'ta'
                  ? 'உலகத் தரத்திலான TMT கம்பிகளை நியாயமான விலையில் தயாரிப்பதில் முன்னோடியாகத் திகழ்வது.'
                  : 'To be pioneers in manufacturing world-class TMT reinforcement bars at an accessible, fair cost.'}
              </p>
            </div>
          </div>
        </div>
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#103D20] text-white p-7 space-y-4">
            <h3 className="font-display text-[26px] font-bold uppercase text-[#F8CE03]">
              {locale === 'ta' ? 'பதிவு செய்யப்பட்ட நிறுவன விவரங்கள்' : 'Verified Corporate Record'}
            </h3>
            <dl className="divide-y divide-white/15 text-[13.5px] tabular-nums">
              {[
                ['Legal Entity', COMPANY.legalName],
                ['CIN', COMPANY.cin],
                ['Incorporated', COMPANY.incorporationDisplay],
                ['ROC', 'Coimbatore, Tamil Nadu'],
                ['NIC Code', '271 — Basic Iron & Steel'],
                ['Published BIS Ref', COMPANY.bisLicenceRef],
                ['Plant Address', COMPANY.fullAddress],
                ['Email', COMPANY.email],
                ['Phone', COMPANY.phoneDisplay],
              ].map(([k, v]) => (
                <div key={k} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#A9BCB0]">{k}</dt>
                  <dd className="font-medium text-white sm:text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}

export function ManufacturingView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow={locale === 'ta' ? 'உற்பத்தி வசதி' : 'Manufacturing Infrastructure'}
        title={locale === 'ta' ? 'உற்பத்தி & CNC ரிப் தொழில்நுட்பம்' : 'Melting, Rolling & CNC Ribbing'}
        description={
          locale === 'ta'
            ? 'மூலப்பொருள் முதல் இறுதி 12 மீட்டர் கம்பி கட்டு வரை கட்டுப்படுத்தப்பட்ட உற்பத்திப் படிகள்.'
            : 'Inside the published process sequence behind Indrola TMT reinforcement bars — from melting and hot rolling to controlled cooling and lab testing.'
        }
        breadcrumbs={[{ label: locale === 'ta' ? 'உற்பத்தி' : 'Manufacturing' }]}
        image="/images/rolling-mill.jpg"
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <img src="/images/rolling-mill.jpg" alt="Illustrative hot rolling mill" className="w-full h-80 object-cover border border-[#CBD3CC]" />
          <img src="/images/quenching-glow.jpg" alt="Illustrative TMT cooling bed" className="w-full h-80 object-cover border border-[#CBD3CC]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { t: 'Melting & Rolling Units', d: 'Published company capabilities include integrated melting and rolling facilities with stage-wise quality supervision from raw material sourcing to finished bars.' },
            { t: 'CNC Rib Cutting & Notching', d: 'Finishing roll grooves machined via CNC processes form consistent transverse rib geometry designed to enhance concrete bond strength.' },
            { t: 'Controlled TMT Cooling', d: 'Precision water quenching, self-tempering, and open-air cooling bed transformation deliver a tough outer shell with a ductile core.' },
          ].map((c, i) => (
            <div key={c.t} className="bg-white border border-[#CBD3CC] p-7 space-y-2.5">
              <span className="font-display text-[32px] font-bold text-[#2F5E2B]">0{i + 1}</span>
              <h3 className="font-display text-[24px] font-bold uppercase text-[#141917]">{c.t}</h3>
              <p className="text-[14px] leading-relaxed text-[#434F48]">{c.d}</p>
            </div>
          ))}
        </div>
        <p className="text-[12.5px] text-[#5B6760] border-l-2 border-[#F8CE03] pl-3">
          {locale === 'ta'
            ? 'படக் குறிப்பு: ஆலைப் படங்கள் பொதுவான TMT உற்பத்தி விளக்கக் காட்சிகள்; அசல் இடிகரை ஆலைப் புகைப்படங்கள் விரைவில் புதுப்பிக்கப்படும்.'
            : 'Photography note: Process imagery on this page is illustrative of steel rolling and cooling operations. Verified on-site photography from Idigarai is scheduled for client handoff.'}
        </p>
        <TmtCrossSection locale={locale} />
      </section>
    </SiteShell>
  );
}

export function TmtTechnologyView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Thermo-Mechanical Treatment"
        title={locale === 'ta' ? 'TMT தொழில்நுட்பம்' : 'TMT Metallurgy Explained'}
        description="Quenching, self-tempering, and atmospheric cooling produce a composite microstructure combining outer strength with inner ductility."
        breadcrumbs={[{ label: locale === 'ta' ? 'TMT தொழில்நுட்பம்' : 'TMT Technology' }]}
        image="/images/quenching-glow.jpg"
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <TmtCrossSection locale={locale} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ['Stage 01 · Quenching', 'Rapid water spray cools only the surface layer leaving the finishing mill, converting outer steel into hard martensite while the core stays hot and austenitic.'],
            ['Stage 02 · Self-Tempering', 'Heat flowing outward from the hot core tempers the brittle martensitic rim into tough tempered martensite.'],
            ['Stage 03 · Atmospheric Cooling', 'On the cooling bed, the bar cools gradually in open air so the austenitic core transforms into a ductile ferrite–pearlite structure.'],
          ].map(([title, body]) => (
            <div key={title} className="bg-white border border-[#CBD3CC] p-7">
              <h3 className="font-display text-[24px] font-bold text-[#103D20] uppercase">{title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#3E4943]">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

export function ProductsOverviewView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="IS 1786:2008 · Ø 6–25 mm"
        title={locale === 'ta' ? 'இன்ட்ரோலா TMT தயாரிப்புகள்' : 'Indrola TMT Products'}
        description="Explore Fe500, Fe500D, Fe550, and Fe550D reinforcement bar grades with published BIS vs Indrola mechanical and chemical specifications."
        breadcrumbs={[{ label: locale === 'ta' ? 'தயாரிப்புகள்' : 'Products' }]}
        image="/images/tmt-macro-ribs.jpg"
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <ProductShowcase locale={locale} />
        <div className="pt-6 border-t border-[#D4DBD5]">
          <h2 className="font-display text-[32px] font-bold uppercase text-[#141917] mb-6">
            {locale === 'ta' ? 'அனைத்து தரங்களையும் ஒப்பிடுக' : 'Quick Grade Comparison'}
          </h2>
          <GradeComparisonTable locale={locale} />
        </div>
      </section>
    </SiteShell>
  );
}

export function GradeDetailView({ locale, grade }: { locale: Locale; grade: ProductGrade }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow={`${grade.standard} · Ø 6–25 mm${grade.featured ? ' · Featured Grade' : ''}`}
        title={`${grade.name} TMT Bars`}
        description={locale === 'ta' ? grade.taglineTa : grade.taglineEn}
        breadcrumbs={[
          { label: locale === 'ta' ? 'தயாரிப்புகள்' : 'Products', href: '/products' },
          { label: grade.code },
        ]}
        image={grade.featured ? '/images/hero-tmt-steel.jpg' : '/images/tmt-macro-ribs.jpg'}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[16px] leading-[1.75] text-[#2F3A34]">
              {locale === 'ta' ? grade.summaryTa : grade.summaryEn}
            </p>
            <div className="bg-[#FFF9DB] border-l-4 border-[#F8CE03] p-4 text-[13.5px] text-[#2E2600]">
              {locale === 'ta' ? grade.suitabilityNoteTa : grade.suitabilityNoteEn}
            </div>
            <div>
              <h2 className="font-display text-[26px] font-bold uppercase text-[#141917] mb-3">
                {locale === 'ta' ? 'பயன்பாட்டுப் பகுதிகள்' : 'Typical Applications'}
              </h2>
              <ul className="space-y-2">
                {(locale === 'ta' ? grade.applicationsTa : grade.applicationsEn).map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-[14.5px] text-[#2F3A34]">
                    <Check className="w-4 h-4 text-[#2F5E2B] shrink-0 mt-1" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2">
              <h2 className="font-display text-[26px] font-bold uppercase text-[#141917] mb-3">
                {locale === 'ta' ? 'நாமினல் எடை & வரம்பு (6–25 mm)' : 'Nominal Weight & Tolerance Chart'}
              </h2>
              <div className="overflow-x-auto border border-[#CBD3CC] bg-white">
                <table className="w-full text-left text-[13.5px] tabular-nums border-collapse">
                  <thead className="bg-[#141917] text-white text-[11px] uppercase tracking-[0.08em]">
                    <tr>
                      <th className="py-3 px-4">Dia (mm)</th>
                      <th className="py-3 px-4">Nominal (kg/m)</th>
                      <th className="py-3 px-4">Min (kg/m)</th>
                      <th className="py-3 px-4">Max (kg/m)</th>
                      <th className="py-3 px-4">12 m Bar (kg)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E9E5]">
                    {DIAMETER_SPECS.map((d) => (
                      <tr key={d.mm}>
                        <td className="py-2.5 px-4 font-bold">Ø {d.mm} mm</td>
                        <td className="py-2.5 px-4">{d.nominalWeightKgPerM.toFixed(3)}</td>
                        <td className="py-2.5 px-4 text-[#4B5650]">{d.minToleranceKgPerM.toFixed(3)}</td>
                        <td className="py-2.5 px-4 text-[#4B5650]">{d.maxToleranceKgPerM.toFixed(3)}</td>
                        <td className="py-2.5 px-4 font-semibold text-[#103D20]">{d.standardBarWeight12m.toFixed(3)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#103D20] text-white p-7 space-y-5">
              <h3 className="font-display text-[26px] font-bold uppercase text-[#F8CE03]">
                {grade.code} Key Thresholds
              </h3>
              <dl className="divide-y divide-white/15 text-[14px] tabular-nums">
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#B7C9BC]">Yield Stress (BIS / Indrola)</dt>
                  <dd className="font-semibold">{grade.mechanical.yieldMinBis} / {grade.mechanical.yieldRangeIndrola}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#B7C9BC]">Tensile Strength</dt>
                  <dd className="font-semibold">{grade.mechanical.tensileMinBis} / {grade.mechanical.tensileRangeIndrola}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#B7C9BC]">Elongation %</dt>
                  <dd className="font-semibold">{grade.mechanical.elongationMinBis}% / {grade.mechanical.elongationRangeIndrola}%</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#B7C9BC]">Carbon Max %</dt>
                  <dd className="font-semibold">{grade.chemical.carbonMaxBis}% / {grade.chemical.carbonIndrola}%</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#B7C9BC]">Sulphur Max %</dt>
                  <dd className="font-semibold">{grade.chemical.sulphurMaxBis}% / {grade.chemical.sulphurIndrola}%</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#B7C9BC]">Phosphorus Max %</dt>
                  <dd className="font-semibold">{grade.chemical.phosphorusMaxBis}% / {grade.chemical.phosphorusIndrola}%</dd>
                </div>
              </dl>
              <div className="flex flex-col gap-3 pt-2">
                <Link
                  href={localizePath(`/quote?grade=${grade.slug}`, locale)}
                  className="inline-flex items-center justify-center gap-2 bg-[#F8CE03] hover:bg-[#F5AE08] text-[#141917] font-bold py-3 transition-colors"
                >
                  Get Today&apos;s Price — {grade.code}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href={localizePath('/calculator', locale)}
                  className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#F8CE03] text-white font-semibold py-3 transition-colors"
                >
                  Calculate Weight
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}

export function SpecsView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Engineering Reference · IS 1786:2008"
        title={locale === 'ta' ? 'தொழில்நுட்ப விவரக்குறிப்புகள்' : 'Technical Specifications'}
        description="Complete chemical, mechanical, and nominal weight & tolerance tables across Fe500, Fe500D, Fe550, and Fe550D."
        breadcrumbs={[{ label: locale === 'ta' ? 'தொழில்நுட்ப விவரங்கள்' : 'Technical Specifications' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        <GradeComparisonTable locale={locale} />
        <div className="space-y-4">
          <h2 className="font-display text-[32px] font-bold uppercase text-[#141917]">
            Nominal Mass & Tolerance Table (6 mm – 25 mm)
          </h2>
          <div className="overflow-x-auto border border-[#CBD3CC] bg-white">
            <table className="w-full text-left text-[13.5px] tabular-nums border-collapse min-w-[680px]">
              <thead className="bg-[#141917] text-white text-[11px] uppercase tracking-[0.08em]">
                <tr>
                  <th className="py-3.5 px-4">Diameter (mm)</th>
                  <th className="py-3.5 px-4">Nominal Weight (kg/m)</th>
                  <th className="py-3.5 px-4">Min Tolerance (kg/m)</th>
                  <th className="py-3.5 px-4">Max Tolerance (kg/m)</th>
                  <th className="py-3.5 px-4">12 m Bar Weight (kg)</th>
                  <th className="py-3.5 px-4">D²/162 Approx (kg/m)</th>
                  <th className="py-3.5 px-4">Typical Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E9E5]">
                {DIAMETER_SPECS.map((d) => (
                  <tr key={d.mm}>
                    <td className="py-3 px-4 font-bold">Ø {d.mm} mm</td>
                    <td className="py-3 px-4 font-semibold text-[#103D20]">{d.nominalWeightKgPerM.toFixed(3)}</td>
                    <td className="py-3 px-4">{d.minToleranceKgPerM.toFixed(3)}</td>
                    <td className="py-3 px-4">{d.maxToleranceKgPerM.toFixed(3)}</td>
                    <td className="py-3 px-4">{d.standardBarWeight12m.toFixed(3)}</td>
                    <td className="py-3 px-4 text-[#5B6760]">{d.theoreticalD2Over162.toFixed(3)}</td>
                    <td className="py-3 px-4 text-[12.5px] text-[#434F48]">
                      {locale === 'ta' ? d.typicalUseTa : d.typicalUseEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

export function QualityView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="In-House Laboratory"
        title={locale === 'ta' ? 'தர உறுதிப்பாடு & பரிசோதனை' : 'Quality Assurance & Testing'}
        description="Published testing procedures covering chemical composition, proof stress, tensile strength, elongation, bend, re-bend, and fracture checks."
        breadcrumbs={[{ label: locale === 'ta' ? 'தர உறுதிப்பாடு' : 'Quality Assurance' }]}
        image="/images/testing-lab.jpg"
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6">
          <img src="/images/testing-lab.jpg" alt="Illustrative tensile testing laboratory" className="w-full h-[380px] object-cover border border-[#CBD3CC]" />
          <p className="text-[12px] text-[#5B6760] mt-2">Illustrative laboratory visual — original Idigarai lab photography scheduled.</p>
        </div>
        <div className="lg:col-span-6 space-y-4">
          {[
            ['Chemical Composition Analysis', 'Verification of Carbon, Sulphur, Phosphorus, and combined S+P thresholds against IS 1786 limits.'],
            ['Proof Stress & Tensile Testing', 'Determines 0.2% proof/yield stress (YS) and ultimate tensile strength (TS) as well as TS/YS safety ratio.'],
            ['Percentage Elongation', 'Measures ductility prior to fracture across minimum IS 1786 gauge lengths.'],
            ['Bend & Re-Bend Testing', 'Assesses cold-bending durability around mandrel diameters without surface cracking.'],
            ['Fracture & Dimensional Checks', 'Cup/cone fracture check, transverse crack inspection, rib uniformity, and rolling mass tolerances.'],
          ].map(([title, desc]) => (
            <div key={title} className="bg-white border border-[#CBD3CC] p-5">
              <h3 className="font-display text-[22px] font-bold uppercase text-[#103D20]">{title}</h3>
              <p className="text-[14px] text-[#434F48] mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

export function CertificationsView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Standards & Verification"
        title={locale === 'ta' ? 'சான்றிதழ்கள் & BIS சரிபார்ப்பு' : 'Certifications & BIS Reference'}
        description="Transparent record of standards referenced by Indrola Steel and how buyers can verify current licence validity directly with BIS."
        breadcrumbs={[{ label: locale === 'ta' ? 'சான்றிதழ்கள்' : 'Certifications' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="bg-[#FFF9DB] border border-[#F5AE08] p-6 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-[#8A6100] shrink-0 mt-0.5" />
          <div className="text-[14px] leading-relaxed text-[#3A2E00] space-y-1">
            <p className="font-bold">Transparency Notice — Verify Live Validity Independently</p>
            <p>
              This website does not publish unverified certificate PDFs or third-party ISO/award badges. Always check the active status, manufacturing premises address, grades, and diameters covered by any licence on the official Bureau of Indian Standards portal.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#CBD3CC] p-7 space-y-3">
            <ShieldCheck className="w-7 h-7 text-[#2F5E2B]" />
            <h2 className="font-display text-[26px] font-bold uppercase text-[#141917]">BIS Licence Reference</h2>
            <p className="font-mono text-[16px] font-bold text-[#103D20]">{COMPANY.bisLicenceRef}</p>
            <p className="text-[14px] text-[#434F48]">
              Referenced on Indrola’s existing website (`indrolasteel.in`) for IS 1786 TMT bars. Confirm current operative status on BIS Care.
            </p>
            <a
              href="https://www.bis.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#103D20] underline underline-offset-4"
            >
              Visit Official BIS Portal <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="bg-white border border-[#CBD3CC] p-7 space-y-3">
            <FileText className="w-7 h-7 text-[#2F5E2B]" />
            <h2 className="font-display text-[26px] font-bold uppercase text-[#141917]">IS 1786:2008</h2>
            <p className="text-[14px] text-[#434F48]">
              Indian Standard governing high-strength deformed steel bars and wires for concrete reinforcement — chemical composition, yield/tensile stress, elongation, and bend tests.
            </p>
          </div>
          <div className="bg-white border border-[#CBD3CC] p-7 space-y-3">
            <FileText className="w-7 h-7 text-[#2F5E2B]" />
            <h2 className="font-display text-[26px] font-bold uppercase text-[#141917]">IS 2830:2012 (Ref.)</h2>
            <p className="text-[14px] text-[#434F48]">
              Carbon steel cast billet ingots, billets, blooms, and slabs for re-rolling. Referenced in historical brand material; confirm current plant scope on request.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

export function ApplicationsView({ locale }: { locale: Locale }) {
  const apps = [
    { img: '/images/construction-residential.jpg', t: 'Independent Houses & Villas', d: 'Footings, plinth beams, columns, lintels, staircases, and slab reinforcement across Tamil Nadu homes.' },
    { img: '/images/construction-commercial.jpg', t: 'Apartments & Commercial Buildings', d: 'High-load frames, shear walls, transfer beams, and multi-storey slabs detailed by structural consultants.' },
    { img: '/images/construction-infrastructure.jpg', t: 'Industrial & Infrastructure Works', d: 'Factory sheds, equipment pedestals, institutional campuses, and heavy reinforced foundations.' },
  ];
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Built Context"
        title={locale === 'ta' ? 'பயன்பாட்டுத் துறைகள்' : 'Structural Applications'}
        description="Typical reinforcement applications across residential, commercial, institutional, and industrial construction. Images represent illustrative application contexts only."
        breadcrumbs={[{ label: locale === 'ta' ? 'பயன்பாடுகள்' : 'Applications' }]}
        image="/images/construction-commercial.jpg"
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {apps.map((a) => (
          <div key={a.t} className="bg-white border border-[#CBD3CC]">
            <img src={a.img} alt={a.t} className="w-full h-64 object-cover" />
            <div className="p-6 space-y-2">
              <h2 className="font-display text-[25px] font-bold uppercase text-[#141917]">{a.t}</h2>
              <p className="text-[14px] text-[#434F48] leading-relaxed">{a.d}</p>
            </div>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}

export function CalculatorView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="IS 1786 Nominal Weight Estimator"
        title={locale === 'ta' ? 'TMT கம்பி எடை கணக்கீட்டாளர்' : 'Steel Weight Calculator'}
        description="Compute approximate bar weight in kilograms and metric tonnes across 6 mm to 25 mm diameters, print to PDF, or send straight to a quote request."
        breadcrumbs={[{ label: locale === 'ta' ? 'எடை கணக்கீட்டாளர்' : 'Calculator' }]}
      />
      <section className="py-16 lg:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <SteelCalculator locale={locale} />
      </section>
    </SiteShell>
  );
}

export function DealersView({ locale, isBecome = false }: { locale: Locale; isBecome?: boolean }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow={isBecome ? 'Channel Partnership' : 'Dealer Locator Enquiry'}
        title={
          isBecome
            ? locale === 'ta'
              ? 'அங்கீகரிக்கப்பட்ட முகவராக இணைய'
              : 'Become an Indrola Dealer'
            : locale === 'ta'
              ? 'அருகிலுள்ள முகவரைக் கண்டறிய'
              : 'Find a Dealer Near You'
        }
        description={
          isBecome
            ? 'Apply to partner with Indrola Steel across Tamil Nadu and neighbouring South Indian districts.'
            : 'We do not display unverified reseller listings. Submit your district, town, or PIN code and our Coimbatore desk will connect you directly with an active supply partner.'
        }
        breadcrumbs={[{ label: isBecome ? 'Become a Dealer' : 'Dealers' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <EnquiryForm locale={locale} type={isBecome ? 'become-dealer' : 'dealer'} />
        </div>
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-[#103D20] text-white p-7 space-y-4">
            <h2 className="font-display text-[26px] font-bold uppercase text-[#F8CE03]">
              Direct Coimbatore Sales Desk
            </h2>
            <p className="text-[14px] text-[#CBD6CE] leading-relaxed">
              For urgent dispatches or verifying whether a local stockist carries authentic Indrola TMT bars, contact our Idigarai office directly.
            </p>
            <div className="space-y-3 text-[14px] pt-2">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F8CE03] shrink-0 mt-1" />
                <span>{COMPANY.fullAddress}</span>
              </p>
              <a href={COMPANY.phoneHref} className="flex items-center gap-2.5 hover:text-[#F8CE03] tabular-nums">
                <Phone className="w-4 h-4 text-[#F8CE03]" />
                {COMPANY.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 hover:text-[#F8CE03]">
                <Mail className="w-4 h-4 text-[#F8CE03]" />
                {COMPANY.email}
              </a>
            </div>
          </div>
          {!isBecome && (
            <Link
              href={localizePath('/become-a-dealer', locale)}
              className="flex items-center justify-between bg-white border border-[#CBD3CC] hover:border-[#103D20] p-6 transition-colors"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F5E2B]">Steel Traders & Retailers</p>
                <p className="font-display text-[22px] font-bold text-[#141917] uppercase mt-1">Apply for Dealership</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#103D20]" />
            </Link>
          )}
        </aside>
      </section>
    </SiteShell>
  );
}

export function KnowledgeIndexView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Guides & Technical Library"
        title={locale === 'ta' ? 'தகவல் மையம்' : 'Knowledge Centre'}
        description="Practical, accurate articles for homeowners, civil engineers, contractors, and procurement teams across Tamil Nadu."
        breadcrumbs={[{ label: locale === 'ta' ? 'வழிகாட்டிகள்' : 'Knowledge Centre' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARTICLES.map((art) => (
          <Link
            key={art.slug}
            href={localizePath(`/knowledge/${art.slug}`, locale)}
            className="group bg-white border border-[#CBD3CC] hover:border-[#103D20] transition-colors flex flex-col"
          >
            <img src={art.image} alt={locale === 'ta' ? art.titleTa : art.titleEn} className="w-full h-44 object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-[0.12em]">
                  <span className="text-[#2F5E2B]">{art.category}</span>
                  <span className="text-[#69756E]">{art.readTimeMinutes} min</span>
                </div>
                <h2 className="font-display text-[22px] font-bold leading-snug text-[#141917] group-hover:text-[#103D20]">
                  {locale === 'ta' ? art.titleTa : art.titleEn}
                </h2>
                <p className="text-[13.5px] leading-relaxed text-[#4B5650]">
                  {locale === 'ta' ? art.summaryTa : art.summaryEn}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#103D20]">
                {locale === 'ta' ? 'படிக்க' : 'Read guide'} <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </SiteShell>
  );
}

export function ArticleDetailView({ locale, article }: { locale: Locale; article: Article }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow={`${article.category} · ${article.readTimeMinutes} min read · ${article.publishedDate}`}
        title={locale === 'ta' ? article.titleTa : article.titleEn}
        description={locale === 'ta' ? article.summaryTa : article.summaryEn}
        breadcrumbs={[
          { label: locale === 'ta' ? 'வழிகாட்டிகள்' : 'Knowledge Centre', href: '/knowledge' },
          { label: article.category },
        ]}
        image={article.image}
      />
      <article className="py-16 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {article.sections.map((sec) => (
          <section key={sec.headingEn} className="space-y-3">
            <h2 className="font-display text-[30px] font-bold text-[#141917] uppercase leading-tight">
              {locale === 'ta' ? sec.headingTa : sec.headingEn}
            </h2>
            {(locale === 'ta' ? sec.bodyTa : sec.bodyEn).map((p, idx) => (
              <p key={idx} className="text-[16px] leading-[1.8] text-[#2F3A34]">
                {p}
              </p>
            ))}
          </section>
        ))}
        <div className="bg-[#103D20] text-white p-6 border-l-4 border-[#F8CE03]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F8CE03] mb-1">Key Takeaway</p>
          <p className="text-[15.5px] font-medium">{locale === 'ta' ? article.takeawayTa : article.takeawayEn}</p>
        </div>
        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            href={localizePath('/calculator', locale)}
            className="bg-[#F8CE03] text-[#141917] font-bold text-[13.5px] px-5 py-3"
          >
            Open Weight Calculator
          </Link>
          <Link
            href={localizePath('/quote', locale)}
            className="border border-[#141917] text-[#141917] font-semibold text-[13.5px] px-5 py-3"
          >
            Get Today&apos;s Price
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}

export function FaqView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Frequently Asked Questions"
        title={locale === 'ta' ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'FAQs'}
        description="Straightforward answers on Indrola grades, diameters, IS 1786 verification, pricing enquiries, and calculator usage."
        breadcrumbs={[{ label: 'FAQ' }]}
      />
      <section className="py-16 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
        {FAQS.map((item) => (
          <details key={item.qEn} className="group bg-white border border-[#CBD3CC] p-6">
            <summary className="cursor-pointer font-display text-[22px] font-bold text-[#141917] list-none flex items-center justify-between gap-4">
              <span>{locale === 'ta' ? item.qTa : item.qEn}</span>
              <span className="text-[#2F5E2B] text-[24px] leading-none group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 pt-3 border-t border-[#E4E9E5] text-[15px] leading-relaxed text-[#3E4943]">
              {locale === 'ta' ? item.aTa : item.aEn}
            </p>
          </details>
        ))}
      </section>
    </SiteShell>
  );
}

export function GalleryView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Visual Library"
        title={locale === 'ta' ? 'படத்தொகுப்பு' : 'Gallery'}
        description="Every visual below is transparently labelled. Illustrative assets will be replaced with verified on-site Idigarai plant photography as supplied by Indrola."
        breadcrumbs={[{ label: locale === 'ta' ? 'படத்தொகுப்பு' : 'Gallery' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALLERY_ITEMS.map((g) => (
          <figure key={g.id} className="bg-white border border-[#CBD3CC] overflow-hidden">
            <img src={g.src} alt={locale === 'ta' ? g.altTa : g.altEn} className="w-full h-60 object-cover" />
            <figcaption className="p-4 flex items-center justify-between gap-2 text-[12.5px]">
              <span className="font-medium text-[#141917]">{locale === 'ta' ? g.labelTa : g.labelEn}</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 bg-[#EBF0EC] text-[#2F5E2B] shrink-0">
                {g.category}
              </span>
            </figcaption>
          </figure>
        ))}
      </section>
    </SiteShell>
  );
}

export function DownloadsView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Documentation"
        title={locale === 'ta' ? 'தரவிறக்கங்கள்' : 'Technical Downloads'}
        description="To avoid serving outdated or placeholder PDFs, official brochure and certificate files are provided on direct request until client-approved PDFs are uploaded."
        breadcrumbs={[{ label: locale === 'ta' ? 'தரவிறக்கங்கள்' : 'Downloads' }]}
      />
      <section className="py-16 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
        {[
          ['Product Specification Sheet (Fe500–Fe550D)', 'Available directly as a live printable web page on /specifications or request PDF via email.'],
          ['Sample Mill Test Certificate (MTC)', 'Supplied per delivery batch or on direct enquiry to indrolasteel@gmail.com.'],
          ['BIS Licence Reference Confirmation', `Published reference: ${COMPANY.bisLicenceRef}. Verify directly via BIS Care or request a signed copy.`],
        ].map(([title, note]) => (
          <div key={title} className="bg-white border border-[#CBD3CC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-[23px] font-bold uppercase text-[#141917]">{title}</h2>
              <p className="text-[14px] text-[#434F48] mt-1">{note}</p>
            </div>
            <Link
              href={localizePath('/quote', locale)}
              className="inline-flex items-center gap-1.5 bg-[#103D20] text-[#F8CE03] font-bold text-[13px] px-4 py-2.5 shrink-0"
            >
              Request Copy <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}

export function CareersView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Work With Us · Coimbatore"
        title={locale === 'ta' ? 'வேலைவாய்ப்புகள்' : 'Careers at Indrola'}
        description="Submit an open expression of interest for plant operations, metallurgy, quality laboratory, maintenance, dispatch, or sales roles in Coimbatore."
        breadcrumbs={[{ label: locale === 'ta' ? 'வேலைவாய்ப்புகள்' : 'Careers' }]}
      />
      <section className="py-16 lg:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
        <EnquiryForm locale={locale} type="careers" />
      </section>
    </SiteShell>
  );
}

export function ContactView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Idigarai · Coimbatore"
        title={locale === 'ta' ? 'தொடர்பு கொள்க' : 'Contact Indrola Steel'}
        description="Reach our manufacturing plant and sales desk directly for bulk orders, technical specifications, dealer enquiries, or site verification."
        breadcrumbs={[{ label: locale === 'ta' ? 'தொடர்பு' : 'Contact' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#103D20] text-white p-8 space-y-5">
            <h2 className="font-display text-[28px] font-bold uppercase text-[#F8CE03]">
              {COMPANY.legalName}
            </h2>
            <div className="space-y-4 text-[14.5px] text-[#DCE6DF]">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F8CE03] shrink-0 mt-0.5" />
                <span>{COMPANY.fullAddress}</span>
              </p>
              <a href={COMPANY.phoneHref} className="flex items-center gap-3 hover:text-[#F8CE03] tabular-nums">
                <Phone className="w-5 h-5 text-[#F8CE03] shrink-0" />
                {COMPANY.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 hover:text-[#F8CE03]">
                <Mail className="w-5 h-5 text-[#F8CE03] shrink-0" />
                {COMPANY.email}
              </a>
            </div>
            <a
              href={COMPANY.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F8CE03] text-[#141917] font-bold text-[13px] px-5 py-2.5"
            >
              Open in Google Maps <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[12.5px] text-[#4B5650] px-1">
            CIN: {COMPANY.cin} · Established {COMPANY.incorporationDisplay}
          </p>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm locale={locale} type="general" />
        </div>
      </section>
    </SiteShell>
  );
}

export function LegalView({ locale, kind }: { locale: Locale; kind: 'privacy' | 'terms' }) {
  const isPrivacy = kind === 'privacy';
  return (
    <SiteShell locale={locale}>
      <PageHero
        locale={locale}
        eyebrow="Legal Information"
        title={isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        description={`Effective December 2026 · ${COMPANY.legalName}`}
        breadcrumbs={[{ label: isPrivacy ? 'Privacy Policy' : 'Terms of Use' }]}
      />
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6 text-[15px] leading-[1.8] text-[#2F3A34]">
        {isPrivacy ? (
          <>
            <p>Indrola Steel Rolling Mills India Private Limited collects enquiry details (name, phone number, email, location, and optional project steel requirements) solely to respond to quotations, dealer requests, technical queries, or recruitment enquiries submitted through this website.</p>
            <p>We do not sell or rent personal contact details to third-party advertisers. Information may be shared with authorised regional supply partners solely when you request a dealer connection near your location.</p>
            <p>To update or request deletion of your enquiry information, email <a href={`mailto:${COMPANY.email}`} className="text-[#103D20] underline font-medium">{COMPANY.email}</a> or call {COMPANY.phoneDisplay}.</p>
          </>
        ) : (
          <>
            <p>Technical tables, standard references (IS 1786:2008), and steel weight calculator outputs are provided for informational and preliminary estimation purposes only. Structural design quantities, grade selection, and bar-bending schedules must always be determined by a qualified structural engineer.</p>
            <p>Quotations provided via enquiry are subject to validity windows, order volume, taxes, and freight confirmation. Verify current BIS licence scope directly through the Bureau of Indian Standards portal.</p>
            <p>All original Indrola trademarks and logos remain the property of {COMPANY.legalName}.</p>
          </>
        )}
      </section>
    </SiteShell>
  );
}

export function GradeIndexCards({ locale }: { locale: Locale }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {PRODUCT_GRADES.map((g) => (
        <Link
          key={g.slug}
          href={localizePath(`/products/${g.slug}`, locale)}
          className="bg-white border border-[#CBD3CC] hover:border-[#103D20] p-6 transition-colors"
        >
          <span className="font-display text-[32px] font-bold text-[#103D20]">{g.code}</span>
          <p className="text-[13px] text-[#4B5650] mt-2">{locale === 'ta' ? g.taglineTa : g.taglineEn}</p>
        </Link>
      ))}
    </div>
  );
}
