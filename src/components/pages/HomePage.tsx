import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowDown,
  ShieldCheck,
  Flame,
  Gauge,
  FlaskConical,
  Layers,
  MapPin,
  Phone,
  Check,
  Scale,
  Ruler,
  BookOpen,
} from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { SectionReveal } from '@/components/SectionReveal';
import { ProductShowcase } from '@/components/ProductShowcase';
import { TmtCrossSection } from '@/components/TmtCrossSection';
import { SteelCalculator } from '@/components/SteelCalculator';
import { COMPANY } from '@/data/company';
import { ARTICLES } from '@/data/articles';
import { UI_COPY, localizePath, type Locale } from '@/lib/i18n';

export function HomePage({ locale }: { locale: Locale }) {
  const t = UI_COPY[locale];

  const credibilityItems = [
    {
      value: '2003',
      labelEn: 'Manufacturing since 16 April 2003',
      labelTa: '16 ஏப்ரல் 2003 முதல் உற்பத்தி',
    },
    {
      value: 'COIMBATORE',
      labelEn: 'Idigarai, Tamil Nadu plant',
      labelTa: 'இடிகரை, தமிழ்நாடு ஆலை',
    },
    {
      value: '4 GRADES',
      labelEn: 'Fe500 · Fe500D · Fe550 · Fe550D',
      labelTa: 'Fe500 · Fe500D · Fe550 · Fe550D',
    },
    {
      value: '6–25 MM',
      labelEn: 'Nominal diameters (IS 1786)',
      labelTa: 'நிலையான விட்ட அளவுகள்',
    },
    {
      value: 'IN-HOUSE',
      labelEn: 'Chemical & mechanical testing',
      labelTa: 'வேதியியல் & இயந்திரவியல் ஆய்வகம்',
    },
    {
      value: 'BIS REF',
      labelEn: `${COMPANY.bisLicenceRef} (verify on BIS Care)`,
      labelTa: `${COMPANY.bisLicenceRef} (BIS Care சரிபார்ப்பு)`,
    },
  ];

  const processSteps = [
    {
      num: '01',
      titleEn: 'Melting & Billet Preparation',
      titleTa: 'உருக்குதல் & பில்லெட் தயாரிப்பு',
      descEn: 'Raw material selection and controlled melting prepare uniform feedstock chemistry prior to rolling.',
      descTa: 'சீரான வேதியியல் கலவையுடன் மூலப்பொருட்கள் உருக்கப்பட்டு ரோலிங் நிலைக்குத் தயாராகின்றன.',
      scopeEn: 'Plant Capability',
      scopeTa: 'ஆலை வசதி',
    },
    {
      num: '02',
      titleEn: 'Rolling & CNC Rib Grooving',
      titleTa: 'ரோலிங் & CNC ரிப் வடிவமைப்பு',
      descEn: 'Finishing rolls grooved with CNC machining form consistent transverse ribs across 6 mm to 25 mm bars.',
      descTa: 'CNC பள்ளங்கள் கொண்ட ரோலிங் உருளைகள் 6 முதல் 25 மி.மீ வரை சீரான வரி வடிவங்களை உருவாக்குகின்றன.',
      scopeEn: 'Plant Capability',
      scopeTa: 'ஆலை வசதி',
    },
    {
      num: '03',
      titleEn: 'Controlled Water Quenching',
      titleTa: 'கட்டுப்படுத்தப்பட்ட நீர் குளிரூட்டல்',
      descEn: 'High-pressure water cools the outer rim rapidly into martensite while the inner core stays hot and austenitic.',
      descTa: 'நீர் பீய்ச்சல் மூலம் வெளிப்புறம் மட்டும் உடனடியாகக் குளிர்ந்து கடினமான மார்டென்சைட்டாக மாறுகிறது.',
      scopeEn: 'TMT Stage 1',
      scopeTa: 'TMT நிலை 1',
    },
    {
      num: '04',
      titleEn: 'Self-Tempering',
      titleTa: 'செல்ஃப்-டெம்பரிங்',
      descEn: 'Residual core heat radiates outward, tempering the martensitic rim into a tough tempered-martensite layer.',
      descTa: 'உட்புற வெப்பம் வெளிப்புற அடுக்கை டெம்பர்ட் மார்டென்சைட்டாக மாற்றி உறுதிப்படுத்துகிறது.',
      scopeEn: 'TMT Stage 2',
      scopeTa: 'TMT நிலை 2',
    },
    {
      num: '05',
      titleEn: 'Atmospheric Cooling Bed',
      titleTa: 'காற்றோட்டக் கூலிங் பெட்',
      descEn: 'Bars cool naturally in open air so the austenitic core transforms into a ductile ferrite–pearlite structure.',
      descTa: 'கூலிங் பெட்டில் காற்றில் மெதுவாகக் குளிர்ந்து உட்புறம் நெகிழ்வான ஃபெரைட்–பியர்லைட்டாக மாறுகிறது.',
      scopeEn: 'TMT Stage 3',
      scopeTa: 'TMT நிலை 3',
    },
    {
      num: '06',
      titleEn: 'In-House Lab Verification',
      titleTa: 'உள் ஆய்வகப் பரிசோதனை',
      descEn: 'Yield stress, tensile strength, elongation, bend, re-bend, and chemical composition checks prior to dispatch.',
      descTa: 'வலிமை, நீட்சித்திறன், வளைவு மற்றும் வேதியியல் பகுப்பாய்வுகளுக்குப் பின்னரே விநியோகம்.',
      scopeEn: 'Quality Gate',
      scopeTa: 'தரப் பரிசோதனை',
    },
  ];

  const whyPillars = [
    {
      icon: Layers,
      titleEn: 'CNC Rib Geometry',
      titleTa: 'துல்லியமான ரிப் வடிவம்',
      descEn: 'Finishing rolls grooved with CNC machining create repeatable transverse ribs for consistent mechanical interlock with concrete.',
      descTa: 'கான்கிரீட்டுடன் உறுதியான பிடிப்புக்கு CNC மூலம் வெட்டப்பட்ட சீரான வரி வடிவங்கள்.',
    },
    {
      icon: Flame,
      titleEn: 'Low Carbon & S+P Control',
      titleTa: 'குறைந்த கார்பன் & S+P கட்டுப்பாடு',
      descEn: 'Controlled carbon (0.23% max target for D-grades) and tightened sulphur/phosphorus limits support weldability and ductility.',
      descTa: 'கட்டுப்படுத்தப்பட்ட கார்பன் மற்றும் சல்பர்-பாஸ்பரஸ் அளவுகள் வெல்டிங் மற்றும் நெகிழ்வுத்தன்மைக்கு உதவுகின்றன.',
    },
    {
      icon: Gauge,
      titleEn: 'Strength with Bendability',
      titleTa: 'வலிமையுடன் வளைவுத்திறன்',
      descEn: 'Composite tempered-martensite rim and ferrite-pearlite core support clean bar bending and re-bending at construction sites.',
      descTa: 'தளத்தில் எளிதாகவும் பாதுகாப்பாகவும் வளைத்துப் பணியாற்ற ஏற்ற இரட்டை நுண்கட்டமைப்பு.',
    },
    {
      icon: Scale,
      titleEn: 'Dimensional Consistency',
      titleTa: 'சீரான எடை & அளவுகள்',
      descEn: 'Monitored rolling tolerances help reduce cutting wastage and keep bundle weights predictable against IS 1786 ranges.',
      descTa: 'கட்டுப்படுத்தப்பட்ட ரோலிங் அளவுகளால் கம்பி வீணாவது குறைந்து எடைத் துல்லியம் பராமரிக்கப்படுகிறது.',
    },
    {
      icon: FlaskConical,
      titleEn: 'In-House Testing Lab',
      titleTa: 'உள் தரப் பரிசோதனை',
      descEn: 'Every production stage is supported by chemical analysis, tensile/yield tests, elongation, bend, re-bend, and crack checks.',
      descTa: 'வேதியியல், இழுவிசை, நீட்சித்திறன் மற்றும் வளைவுச் சோதனைகளுக்கான உள் ஆய்வகம்.',
    },
    {
      icon: Ruler,
      titleEn: 'IS 1786 Alignment',
      titleTa: 'IS 1786 தரநிலை இணக்கம்',
      descEn: 'Published specifications map directly to IS 1786:2008 chemical and mechanical benchmarks for clear engineering comparison.',
      descTa: 'பொறியாளர்கள் எளிதாக ஒப்பிடும் வகையில் IS 1786:2008 தரநிலைகளுக்கு ஏற்ப அமைக்கப்பட்ட விவரக்குறிப்புகள்.',
    },
  ];

  const applications = [
    {
      img: '/images/construction-residential.jpg',
      tagEn: 'Residential',
      tagTa: 'குடியிருப்பு',
      titleEn: 'Independent Houses & Villas',
      titleTa: 'தனி வீடுகள் & வில்லாக்கள்',
      descEn: 'Columns, plinth beams, footings, staircases, and roof slabs for Tamil Nadu homes.',
      descTa: 'தூண்கள், பிளிந்த் பீம்கள், அடித்தளங்கள் மற்றும் கூரை சிலாப்கள்.',
    },
    {
      img: '/images/construction-commercial.jpg',
      tagEn: 'Commercial',
      tagTa: 'வணிகம்',
      titleEn: 'Apartments & Commercial Frames',
      titleTa: 'அடுக்குமாடி & வணிகக் கட்டிடங்கள்',
      descEn: 'Higher-load RCC columns, shear walls, and deep structural beams per consultant BBS.',
      descTa: 'பல மாடி தூண்கள், சுவர்கள் மற்றும் கனரக பீம் கட்டமைப்புகள்.',
    },
    {
      img: '/images/construction-infrastructure.jpg',
      tagEn: 'Industrial & Civil',
      tagTa: 'தொழில்துறை',
      titleEn: 'Industrial Sheds & Foundations',
      titleTa: 'தொழிற்சாலை & அடித்தளப் பணிகள்',
      descEn: 'Heavy pedestals, machine bases, institutional blocks, and reinforced civil structures.',
      descTa: 'இயந்திர அடித்தளங்கள், நிறுவனக் கட்டிடங்கள் மற்றும் கனரக RCC பணிகள்.',
    },
  ];

  const featuredArticles = ARTICLES.slice(0, 3);

  return (
    <SiteShell locale={locale}>
      {/* SECTION 2 — CINEMATIC HERO */}
      <section className="relative min-h-[82vh] lg:min-h-[750px] flex items-center bg-[#0C1511] text-white overflow-hidden">
        <img
          src="/images/hero-tmt-steel.jpg"
          alt="Ribbed high-strength TMT steel reinforcement bars"
          className="absolute inset-0 w-full h-full object-cover object-right scale-[1.01]"
          fetchPriority="high"
        />
        {/* Layered dark forest/charcoal gradient preserving full left typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09120D]/95 via-[#0B1710]/78 to-[#0B1710]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09120D]/90 via-transparent to-[#09120D]/40" />

        {/* Subtle signature diagonal rib vector line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-[54%] w-[1px] bg-[#F8CE03]/22 origin-bottom -skew-x-[18deg] hidden lg:block"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-20">
          <div className="max-w-2xl space-y-6">
            <p className="rib-accent-line text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#F8CE03]">
              {t.heroEyebrow}
            </p>
            <h1
              className={
                locale === 'ta'
                  ? 'font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.18] text-white'
                  : 'font-display text-[52px] sm:text-[68px] lg:text-[86px] font-bold leading-[0.94] tracking-[-0.025em] uppercase text-white'
              }
            >
              {t.heroHeadline}
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#D3DDD6] max-w-xl font-normal">
              {t.heroSubhead}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <Link
                href={localizePath('/products', locale)}
                className="inline-flex items-center gap-2 bg-[#F8CE03] hover:bg-[#F5AE08] text-[#141917] font-bold text-[14px] px-7 py-3.5 transition-colors rib-chamfer-tr"
              >
                {t.ctaExplore}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href={localizePath('/quote', locale)}
                className="inline-flex items-center gap-2 border border-white/40 hover:border-[#F8CE03] hover:text-[#F8CE03] text-white font-semibold text-[14px] px-7 py-3.5 transition-colors backdrop-blur-[2px]"
              >
                {t.ctaQuote}
              </Link>
            </div>

            {/* Compact technical index strip inside hero */}
            <div className="pt-8 border-t border-white/15 grid grid-cols-3 gap-5 max-w-lg text-[12px]">
              <div>
                <span className="block font-display text-[22px] font-bold text-[#F8CE03] leading-none">
                  Fe 550D
                </span>
                <span className="block text-[#B8C0C5] mt-1">
                  {locale === 'ta' ? 'முக்கிய தரம்' : 'Featured Grade'}
                </span>
              </div>
              <div>
                <span className="block font-display text-[22px] font-bold text-white leading-none">
                  6–25 mm
                </span>
                <span className="block text-[#B8C0C5] mt-1">
                  {locale === 'ta' ? 'விட்ட அளவுகள்' : 'Bar Diameters'}
                </span>
              </div>
              <div>
                <span className="block font-display text-[22px] font-bold text-white leading-none">
                  IS 1786
                </span>
                <span className="block text-[#B8C0C5] mt-1">
                  {locale === 'ta' ? 'தரநிலை வரம்பு' : 'Standard Spec'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#credibility"
          className="hidden sm:inline-flex items-center gap-2 absolute bottom-7 right-24 lg:right-28 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70 hover:text-[#F8CE03] transition-colors"
        >
          {locale === 'ta' ? 'கீழே செல்க' : 'Scroll'}
          <ArrowDown className="w-3.5 h-3.5" />
        </a>

        {/* Signature Yellow/Green Bottom Edge */}
        <div className="absolute bottom-0 inset-x-0 h-[4px] flex">
          <div className="w-[28%] bg-[#F8CE03]" />
          <div className="flex-1 bg-[#2F5E2B]" />
        </div>
      </section>

      {/* SECTION 3 — BRAND CREDIBILITY STRIP */}
      <section id="credibility" className="bg-white border-b border-[#D4DBD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-6 gap-x-6 divide-y-0 lg:divide-x divide-[#E2E8E3]">
            {credibilityItems.map((item, idx) => (
              <div key={item.value} className={idx > 0 ? 'lg:pl-6' : ''}>
                <p className="font-display text-[24px] sm:text-[26px] font-bold text-[#103D20] leading-none tabular-nums">
                  {item.value}
                </p>
                <p className="text-[12px] text-[#4B5650] mt-1.5 leading-snug">
                  {locale === 'ta' ? item.labelTa : item.labelEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — ABOUT INDROLA */}
      <section className="py-20 lg:py-28 bg-[#F5F7F5] rib-stripe-light">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <SectionReveal className="lg:col-span-6 space-y-6">
            <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F5E2B]">
              {t.aboutEyebrow}
            </p>
            <h2 className="font-display text-[38px] sm:text-[48px] font-bold leading-[0.98] tracking-[-0.02em] text-[#141917] uppercase">
              {t.aboutHeadline}
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#35403A] max-w-xl">
              {t.aboutBody}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#D4DBD5]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F5E2B]">
                  {locale === 'ta' ? 'நிறுவனப் பதிவு (CIN)' : 'Corporate Identity'}
                </p>
                <p className="text-[13.5px] font-semibold text-[#141917] tabular-nums mt-1">
                  {COMPANY.cin}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F5E2B]">
                  {locale === 'ta' ? 'தொழிற்சாலை முகவரி' : 'Registered Plant'}
                </p>
                <p className="text-[13.5px] font-semibold text-[#141917] mt-1">
                  Idigarai, Coimbatore – 641 022
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href={localizePath('/about', locale)}
                className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#103D20] border-b-2 border-[#F8CE03] pb-1 hover:text-[#2F5E2B] transition-colors"
              >
                {t.aboutLink}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-6">
            <figure className="relative">
              <div className="border border-[#CBD3CC] bg-white p-2">
                <img
                  src="/images/steel-bundles-yard.jpg"
                  alt="Neatly stacked 12-metre TMT steel bar bundles in a South Indian steel dispatch bay"
                  className="w-full h-[320px] sm:h-[400px] object-cover"
                />
              </div>
              {/* Authentic badge accent */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 bg-[#103D20] text-white px-5 py-3.5 border-l-4 border-[#F8CE03]">
                <div>
                  <span className="block font-display text-[26px] font-bold leading-none tabular-nums">23+</span>
                  <span className="block text-[10.5px] uppercase tracking-[0.14em] text-[#C8D8CE] mt-0.5">
                    {locale === 'ta' ? 'ஆண்டுகள் பாரம்பரியம்' : 'Years since 2003'}
                  </span>
                </div>
              </div>
              <figcaption className="text-[11px] text-[#5B6760] mt-3 sm:mt-7 sm:text-right">
                {t.illustrativeNote}
              </figcaption>
            </figure>
          </SectionReveal>
        </div>
      </section>

      {/* SECTION 5 — INTERACTIVE PRODUCT EXPERIENCE */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#D4DBD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F5E2B]">
                {t.productsEyebrow}
              </p>
              <h2 className="font-display text-[38px] sm:text-[50px] font-bold leading-[0.98] tracking-[-0.02em] text-[#141917] uppercase">
                {t.productsHeadline}
              </h2>
              <p className="text-[14.5px] text-[#4B5650] leading-relaxed">
                {t.productsNote}
              </p>
            </div>
            <Link
              href={localizePath('/products/compare', locale)}
              className="inline-flex items-center gap-2 shrink-0 border border-[#141917] px-5 py-2.5 text-[13px] font-semibold hover:bg-[#141917] hover:text-white transition-colors self-start lg:self-auto"
            >
              {t.ctaCompare}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <ProductShowcase locale={locale} />
        </div>
      </section>

      {/* SECTION 6 — MANUFACTURING JOURNEY & CROSS SECTION */}
      <section className="py-20 lg:py-28 bg-[#0E1813] text-white rib-stripe-subtle">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#F8CE03]">
                {t.mfgEyebrow}
              </p>
              <h2 className="font-display text-[40px] sm:text-[54px] font-bold leading-[0.96] tracking-[-0.02em] uppercase">
                {t.mfgHeadline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-[#C9D3CC]">
                {t.mfgSubhead}
              </p>
            </div>
          </div>

          {/* Dual Process Photography */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <figure className="relative overflow-hidden border border-white/12 bg-[#141917]">
              <img
                src="/images/rolling-mill.jpg"
                alt="Hot rolling mill processing glowing steel bar — illustrative industrial visual"
                className="w-full h-[260px] sm:h-[320px] object-cover"
              />
              <figcaption className="px-4 py-3 bg-[#101C16] border-t border-white/10 flex items-center justify-between text-[12px]">
                <span className="font-semibold text-white">
                  {locale === 'ta' ? 'ஹாட் ரோலிங் & CNC ரிப் நிலை' : 'Hot Rolling Stage (Illustrative)'}
                </span>
                <span className="text-[#F8CE03] font-mono text-[11px]">STAGE 01–02</span>
              </figcaption>
            </figure>
            <figure className="relative overflow-hidden border border-white/12 bg-[#141917]">
              <img
                src="/images/quenching-glow.jpg"
                alt="Quenching and mechanical cooling bed line — illustrative industrial visual"
                className="w-full h-[260px] sm:h-[320px] object-cover"
              />
              <figcaption className="px-4 py-3 bg-[#101C16] border-t border-white/10 flex items-center justify-between text-[12px]">
                <span className="font-semibold text-white">
                  {locale === 'ta' ? 'குவென்சிங் & கூலிங் பெட்' : 'Quenching & Cooling Bed (Illustrative)'}
                </span>
                <span className="text-[#F8CE03] font-mono text-[11px]">STAGE 03–05</span>
              </figcaption>
            </figure>
          </div>

          {/* 6-Step Engineering Sequence */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/12">
            {processSteps.map((step) => (
              <div key={step.num} className="p-6 sm:p-7 border-r border-b border-white/12 hover:bg-white/[0.03] transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-[36px] font-bold text-[#F8CE03] leading-none tabular-nums">
                    {step.num}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 border border-white/20 text-[#C8D8CE]">
                    {locale === 'ta' ? step.scopeTa : step.scopeEn}
                  </span>
                </div>
                <h3 className="font-display text-[22px] font-bold uppercase tracking-[0.01em] text-white">
                  {locale === 'ta' ? step.titleTa : step.titleEn}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#BCC8C0]">
                  {locale === 'ta' ? step.descTa : step.descEn}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Microstructure Cross-Section */}
          <TmtCrossSection locale={locale} />
        </div>
      </section>

      {/* SECTION 7 — WHY INDROLA */}
      <section className="py-20 lg:py-28 bg-[#F5F7F5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F5E2B]">
              {t.whyEyebrow}
            </p>
            <h2 className="font-display text-[38px] sm:text-[50px] font-bold leading-[0.98] tracking-[-0.02em] text-[#141917] uppercase">
              {t.whyHeadline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D4DBD5] bg-white">
            {whyPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.titleEn} className="p-7 border-r border-b border-[#D4DBD5] space-y-3">
                  <div className="w-10 h-10 bg-[#103D20] text-[#F8CE03] flex items-center justify-center rib-chamfer-tr">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-[23px] font-bold text-[#141917] uppercase leading-tight pt-1">
                    {locale === 'ta' ? pillar.titleTa : pillar.titleEn}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#434F48]">
                    {locale === 'ta' ? pillar.descTa : pillar.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 — QUALITY & TESTING */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#D4DBD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <SectionReveal className="lg:col-span-6">
            <figure className="border border-[#CBD3CC] bg-[#F5F7F5] p-2">
              <img
                src="/images/testing-lab.jpg"
                alt="Hydraulic Universal Testing Machine testing a ribbed TMT bar specimen"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <figcaption className="px-3 py-2.5 text-[11.5px] text-[#4B5650]">
                {locale === 'ta'
                  ? 'விளக்கக் காட்சி: ஹைட்ராலிக் UTM இழுவிசைப் பரிசோதனை இயந்திரம்.'
                  : 'Illustrative laboratory visual — Hydraulic Universal Testing Machine (UTM) tensile check.'}
              </figcaption>
            </figure>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F5E2B]">
              {t.qualityEyebrow}
            </p>
            <h2 className="font-display text-[38px] sm:text-[50px] font-bold leading-[0.98] tracking-[-0.02em] text-[#141917] uppercase">
              {t.qualityHeadline}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3D4842]">
              {locale === 'ta'
                ? 'இன்ட்ரோலா வெளியிட்டுள்ள தரச் சோதனைப் பட்டியலின்படி, மூலப்பொருள் முதல் இறுதி கம்பி வரை உள் ஆய்வகத்தில் வேதியியல் மற்றும் இயந்திரவியல் பரிசோதனைகள் மேற்கொள்ளப்படுகின்றன.'
                : 'According to Indrola’s published testing protocol, bars undergo chemical and mechanical evaluation inside the in-house laboratory before dispatch.'}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] text-[#141917]">
              {(locale === 'ta'
                ? [
                    'வேதியியல் பகுப்பாய்வு (C, S, P)',
                    'ஈல்டு / ப்ரூஃப் வலிமை சோதனை',
                    'டென்சைல் (உடைவு) வலிமை',
                    'நீட்சித்திறன் (Elongation %)',
                    'பெண்ட் & ரீ-பெண்ட் சோதனைகள்',
                    'எடை வரம்பு & மேற்பரப்புச் சோதனை',
                  ]
                : [
                    'Chemical analysis (C, S, P)',
                    'Yield / 0.2% proof stress',
                    'Ultimate tensile strength',
                    'Percentage elongation',
                    'Bend & re-bend ductility tests',
                    'Mass tolerance & fracture inspection',
                  ]
              ).map((item) => (
                <li key={item} className="flex items-start gap-2.5 bg-[#F5F7F5] border border-[#E0E6E1] px-3.5 py-2.5">
                  <Check className="w-4 h-4 text-[#2F5E2B] shrink-0 mt-0.5" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-start gap-3 p-4 bg-[#103D20] text-white border-l-4 border-[#F8CE03]">
              <ShieldCheck className="w-5 h-5 text-[#F8CE03] shrink-0 mt-0.5" />
              <div className="text-[13px] leading-relaxed">
                <p className="font-bold">
                  Published BIS Reference: {COMPANY.bisLicenceRef} ({COMPANY.primaryStandard})
                </p>
                <p className="text-[#CBD6CE] mt-0.5">
                  {locale === 'ta'
                    ? 'தற்போதைய உரிம செல்லுபடியை BIS Care செயலி அல்லது bis.gov.in இணையதளத்தில் நேரடியாகச் சரிபார்க்கலாம்.'
                    : 'Independently verify live validity, premises address, and product scope on the official BIS Care app or bis.gov.in.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href={localizePath('/quality', locale)}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#103D20] border-b-2 border-[#F8CE03] pb-1"
              >
                {locale === 'ta' ? 'ஆய்வக விவரங்கள்' : 'Explore Quality Assurance'}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href={localizePath('/certifications', locale)}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#3E4943] hover:text-[#103D20] border-b border-[#C6CFC8] pb-1"
              >
                {locale === 'ta' ? 'சான்றிதழ் நிலை' : 'Verification Status'}
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* SECTION 9 — APPLICATIONS */}
      <section className="py-20 lg:py-28 bg-[#F5F7F5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F5E2B]">
                {t.appsEyebrow}
              </p>
              <h2 className="font-display text-[38px] sm:text-[50px] font-bold leading-[0.98] tracking-[-0.02em] text-[#141917] uppercase">
                {t.appsHeadline}
              </h2>
            </div>
            <p className="text-[12px] text-[#5B6760] max-w-xs">{t.appsDisclaimer}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {applications.map((app) => (
              <article key={app.tagEn} className="group bg-white border border-[#CBD3CC] overflow-hidden flex flex-col">
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={app.img}
                    alt={locale === 'ta' ? app.titleTa : app.titleEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 bg-[#103D20] text-[#F8CE03] text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1">
                    {locale === 'ta' ? app.tagTa : app.tagEn}
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="font-display text-[25px] font-bold text-[#141917] leading-tight uppercase">
                    {locale === 'ta' ? app.titleTa : app.titleEn}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#434F48]">
                    {locale === 'ta' ? app.descTa : app.descEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — STEEL CALCULATOR */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#D4DBD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F5E2B]">
                {t.calcEyebrow}
              </p>
              <h2 className="font-display text-[38px] sm:text-[50px] font-bold leading-[0.98] tracking-[-0.02em] text-[#141917] uppercase">
                {t.calcHeadline}
              </h2>
              <p className="text-[15px] text-[#4B5650]">{t.calcSubhead}</p>
            </div>
            <Link
              href={localizePath('/calculator', locale)}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#103D20] border-b-2 border-[#F8CE03] pb-1 self-start lg:self-auto"
            >
              {locale === 'ta' ? 'முழுப் பக்க கணக்கீட்டாளர்' : 'Open Full Calculator Page'}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <SteelCalculator locale={locale} compact />
        </div>
      </section>

      {/* SECTION 11 — DEALER NETWORK */}
      <section className="py-20 lg:py-24 bg-[#103D20] text-white rib-stripe-subtle">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#F8CE03]">
              {t.dealerEyebrow}
            </p>
            <h2 className="font-display text-[38px] sm:text-[50px] font-bold leading-[0.98] uppercase">
              {t.dealerHeadline}
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#CBD6CE] max-w-xl">
              {t.dealerBody}
            </p>
            <p className="text-[12.5px] text-[#A2B6A8] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#F8CE03] shrink-0" />
              {locale === 'ta'
                ? 'கோயம்புத்தூர், திருப்பூர், பொள்ளாச்சி, ஈரோடு மற்றும் தமிழ்நாடு முழுவதும் விநியோகத் தொடர்பு உதவி.'
                : 'Supply assistance for Coimbatore, Tiruppur, Pollachi, Erode, and wider Tamil Nadu via verified enquiry.'}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
            <Link
              href={localizePath('/dealers', locale)}
              className="inline-flex items-center gap-2 bg-[#F8CE03] hover:bg-[#F5AE08] text-[#141917] font-bold text-[14px] px-7 py-3.5 transition-colors rib-chamfer-tr"
            >
              {t.ctaFindDealer}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href={localizePath('/become-a-dealer', locale)}
              className="inline-flex items-center gap-2 border border-white/35 hover:border-[#F8CE03] hover:text-[#F8CE03] text-white font-semibold text-[14px] px-7 py-3.5 transition-colors"
            >
              {t.ctaBecomeDealer}
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 12 — KNOWLEDGE CENTRE */}
      <section className="py-20 lg:py-28 bg-[#F5F7F5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="rib-accent-line text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F5E2B]">
                {t.knowledgeEyebrow}
              </p>
              <h2 className="font-display text-[38px] sm:text-[50px] font-bold leading-[0.98] text-[#141917] uppercase">
                {t.knowledgeHeadline}
              </h2>
            </div>
            <Link
              href={localizePath('/knowledge', locale)}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#103D20] border-b-2 border-[#F8CE03] pb-1 self-start sm:self-auto"
            >
              <BookOpen className="w-4 h-4" />
              {locale === 'ta' ? 'அனைத்து 12 வழிகாட்டிகள்' : 'View All 12 Guides'}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((art) => (
              <Link
                key={art.slug}
                href={localizePath(`/knowledge/${art.slug}`, locale)}
                className="group bg-white border border-[#CBD3CC] hover:border-[#103D20] transition-colors flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-[#141917]">
                  <img
                    src={art.image}
                    alt={locale === 'ta' ? art.titleTa : art.titleEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em]">
                      <span className="text-[#2F5E2B]">{art.category}</span>
                      <span className="text-[#69756E]">{art.readTimeMinutes} min read</span>
                    </div>
                    <h3 className="font-display text-[22px] font-bold leading-snug text-[#141917] group-hover:text-[#103D20]">
                      {locale === 'ta' ? art.titleTa : art.titleEn}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[#4B5650]">
                      {locale === 'ta' ? art.summaryTa : art.summaryEn}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#103D20]">
                    {locale === 'ta' ? 'மேலும் படிக்க' : 'Read guide'}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13 — ENQUIRY CTA */}
      <section className="relative bg-[#F8CE03] text-[#141917] py-16 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-40px] top-[-60px] w-[360px] h-[360px] border-[36px] border-[#141917]/[0.06] -skew-x-[16deg]"
        />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-[42px] sm:text-[56px] font-bold leading-[0.95] uppercase tracking-[-0.02em]">
              {t.ctaBannerHeadline}
            </h2>
            <p className="text-[16px] leading-relaxed text-[#242B28]">
              {t.ctaBannerBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href={localizePath('/quote', locale)}
              className="inline-flex items-center gap-2 bg-[#141917] hover:bg-[#103D20] text-white font-bold text-[14px] px-7 py-4 transition-colors rib-chamfer-tr"
            >
              {t.ctaQuote}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-2 border-2 border-[#141917] hover:bg-[#141917] hover:text-white text-[#141917] font-bold text-[14px] px-6 py-4 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
