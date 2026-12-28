'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCT_GRADES, type GradeSlug } from '@/data/company';
import { localizePath, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function ProductShowcase({ locale }: { locale: Locale }) {
  const [selectedSlug, setSelectedSlug] = useState<GradeSlug>('fe550d');
  const grade = PRODUCT_GRADES.find((g) => g.slug === selectedSlug) || PRODUCT_GRADES[0];

  return (
    <div className="space-y-6">
      {/* Grade Selector Tabs */}
      <div
        role="tablist"
        aria-label="Indrola TMT grades"
        className="grid grid-cols-2 lg:grid-cols-4 border border-[#CBD3CC] bg-white"
      >
        {PRODUCT_GRADES.map((item) => {
          const active = item.slug === selectedSlug;
          return (
            <button
              key={item.slug}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setSelectedSlug(item.slug)}
              className={cn(
                'relative px-4 sm:px-6 py-4 sm:py-5 text-left transition-colors border-r last:border-r-0 border-b lg:border-b-0 border-[#D4DBD5]',
                active
                  ? 'bg-[#103D20] text-white'
                  : 'bg-white text-[#141917] hover:bg-[#F2F5F2]'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.01em] leading-none">
                  {item.code}
                </span>
                {item.featured && (
                  <span
                    className={cn(
                      'text-[9.5px] font-bold uppercase tracking-[0.14em] px-2 py-0.5',
                      active
                        ? 'bg-[#F8CE03] text-[#141917]'
                        : 'bg-[#EBF0EC] text-[#103D20]'
                    )}
                  >
                    {locale === 'ta' ? 'முக்கியம்' : 'Featured'}
                  </span>
                )}
              </div>
              <p
                className={cn(
                  'mt-1.5 text-[12px] tabular-nums',
                  active ? 'text-[#C8D8CE]' : 'text-[#4B5650]'
                )}
              >
                YS ≥ {item.mechanical.yieldMinBis} · EL ≥ {item.mechanical.elongationMinBis}%
              </p>
              {active && (
                <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#F8CE03]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Grade Specification Sheet */}
      <AnimatePresence mode="wait">
        <motion.div
          key={grade.slug}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 border border-[#CBD3CC] bg-white"
        >
          {/* Left Narrative + Macro Image */}
          <div className="lg:col-span-5 flex flex-col border-b lg:border-b-0 lg:border-r border-[#D4DBD5]">
            <div className="relative h-52 sm:h-60 overflow-hidden bg-[#141917]">
              <img
                src={grade.featured ? '/images/hero-tmt-steel.jpg' : '/images/tmt-macro-ribs.jpg'}
                alt={`${grade.name} reinforcement bar profile`}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141917]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#F8CE03] font-bold">
                    {grade.standard}
                  </span>
                  <h3 className="font-display text-[36px] font-bold leading-none mt-1">
                    {grade.name}
                  </h3>
                </div>
                <span className="text-[12px] font-mono bg-white/15 px-2.5 py-1 border border-white/25">
                  Ø 6–25 mm
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-[16px] font-semibold text-[#103D20] leading-snug">
                  {locale === 'ta' ? grade.taglineTa : grade.taglineEn}
                </p>
                <p className="text-[14px] leading-relaxed text-[#3E4943]">
                  {locale === 'ta' ? grade.summaryTa : grade.summaryEn}
                </p>
                <div className="flex items-start gap-2.5 pt-2 text-[12.5px] text-[#4B5650] bg-[#F5F7F5] p-3 border-l-2 border-[#2F5E2B]">
                  <ShieldCheck className="w-4 h-4 text-[#2F5E2B] shrink-0 mt-0.5" />
                  <span>{locale === 'ta' ? grade.suitabilityNoteTa : grade.suitabilityNoteEn}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={localizePath(`/quote?grade=${grade.slug}`, locale)}
                  className="inline-flex items-center gap-1.5 bg-[#F8CE03] hover:bg-[#F5AE08] text-[#141917] font-bold text-[13px] px-5 py-2.5 transition-colors rib-chamfer-tr"
                >
                  {locale === 'ta' ? 'இன்றைய விலை அறிய' : `Quote ${grade.code}`}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href={localizePath(`/products/${grade.slug}`, locale)}
                  className="inline-flex items-center gap-1.5 border border-[#141917] hover:bg-[#141917] hover:text-white text-[#141917] font-semibold text-[13px] px-5 py-2.5 transition-colors"
                >
                  {locale === 'ta' ? 'முழு விவரங்கள்' : 'Full Datasheet'}
                </Link>
              </div>
            </div>
          </div>

          {/* Right Technical Tables */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-7">
            {/* Mechanical */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2F5E2B] mb-3">
                {locale === 'ta'
                  ? 'இயந்திரவியல் பண்புகள் (Mechanical Properties)'
                  : 'Mechanical Properties · BIS Min vs Indrola Published Range'}
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13.5px] border-collapse tabular-nums">
                  <thead>
                    <tr className="bg-[#F5F7F5] border-y border-[#D4DBD5] text-[11.5px] uppercase tracking-[0.06em] text-[#4B5650]">
                      <th className="py-2.5 px-3 font-semibold">{locale === 'ta' ? 'அளவுரு' : 'Parameter'}</th>
                      <th className="py-2.5 px-3 font-semibold">IS 1786 Min</th>
                      <th className="py-2.5 px-3 font-semibold text-[#103D20]">{locale === 'ta' ? 'இன்ட்ரோலா' : 'Indrola Range'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E9E5]">
                    <tr>
                      <td className="py-2.5 px-3 font-medium">{locale === 'ta' ? 'ஈல்டு வலிமை (N/mm²)' : '0.2% Proof / Yield Stress (N/mm²)'}</td>
                      <td className="py-2.5 px-3">{grade.mechanical.yieldMinBis}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#103D20]">{grade.mechanical.yieldRangeIndrola}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">{locale === 'ta' ? 'டென்சைல் வலிமை (N/mm²)' : 'Ultimate Tensile Strength (N/mm²)'}</td>
                      <td className="py-2.5 px-3">{grade.mechanical.tensileMinBis}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#103D20]">{grade.mechanical.tensileRangeIndrola}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">{locale === 'ta' ? 'நீட்சித்திறன் (Elongation %)' : 'Percentage Elongation (%)'}</td>
                      <td className="py-2.5 px-3">{grade.mechanical.elongationMinBis.toFixed(1)}%</td>
                      <td className="py-2.5 px-3 font-semibold text-[#103D20]">{grade.mechanical.elongationRangeIndrola}%</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">{locale === 'ta' ? 'TS / YS விகிதம் (குறைந்தபட்சம்)' : 'TS / YS Ratio (Min)'}</td>
                      <td className="py-2.5 px-3">{grade.mechanical.tsYsRatioMinBis.toFixed(2)}</td>
                      <td className="py-2.5 px-3 text-[#4B5650]">{locale === 'ta' ? 'IS 1786 வரம்பின்படி' : 'Per batch MTC'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chemical */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2F5E2B] mb-3">
                {locale === 'ta'
                  ? 'வேதியியல் கலவை வரம்புகள் (அதிகபட்சம் %)'
                  : 'Chemical Composition (Maximum %)'}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
                {[
                  { label: 'Carbon (C)', bis: grade.chemical.carbonMaxBis, ind: grade.chemical.carbonIndrola },
                  { label: 'Sulphur (S)', bis: grade.chemical.sulphurMaxBis, ind: grade.chemical.sulphurIndrola },
                  { label: 'Phosphorus (P)', bis: grade.chemical.phosphorusMaxBis, ind: grade.chemical.phosphorusIndrola },
                  { label: 'S + P Total', bis: grade.chemical.spCombinedMaxBis, ind: null },
                ].map((el) => (
                  <div key={el.label} className="border border-[#D4DBD5] bg-[#F5F7F5] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4B5650]">
                      {el.label}
                    </p>
                    <p className="font-display text-[24px] font-bold text-[#141917] leading-tight mt-1">
                      {el.ind !== null ? `${el.ind.toFixed(el.label === 'Carbon (C)' ? 2 : 3)}%` : `≤ ${el.bis.toFixed(3)}%`}
                    </p>
                    <p className="text-[11px] text-[#5B6760] mt-0.5">
                      BIS Max: {el.bis.toFixed(el.label === 'Carbon (C)' ? 2 : 3)}%
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Diameters */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2F5E2B] mb-3">
                {locale === 'ta' ? 'கிடைக்கும் விட்டங்கள்' : 'Available Diameters'}
              </h4>
              <div className="flex flex-wrap gap-2">
                {grade.diametersMm.map((mm) => (
                  <span
                    key={mm}
                    className="inline-flex items-center px-3 py-1.5 border border-[#CBD3CC] bg-white text-[13px] font-semibold text-[#141917] tabular-nums"
                  >
                    Ø {mm} mm
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
