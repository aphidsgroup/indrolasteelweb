'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRODUCT_GRADES } from '@/data/company';
import { localizePath, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function GradeComparisonTable({ locale }: { locale: Locale }) {
  const [ductileOnly, setDuctileOnly] = useState(false);
  const grades = ductileOnly
    ? PRODUCT_GRADES.filter((g) => g.slug.endsWith('d'))
    : PRODUCT_GRADES;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex border border-[#C8D1CA] bg-white p-1">
          <button
            type="button"
            onClick={() => setDuctileOnly(false)}
            className={cn(
              'px-4 py-2 text-[13px] font-semibold transition-colors',
              !ductileOnly ? 'bg-[#103D20] text-white' : 'text-[#3E4943] hover:bg-[#F2F5F2]'
            )}
          >
            {locale === 'ta' ? 'அனைத்து 4 தரங்கள்' : 'All 4 Grades'}
          </button>
          <button
            type="button"
            onClick={() => setDuctileOnly(true)}
            className={cn(
              'px-4 py-2 text-[13px] font-semibold transition-colors',
              ductileOnly ? 'bg-[#103D20] text-white' : 'text-[#3E4943] hover:bg-[#F2F5F2]'
            )}
          >
            {locale === 'ta' ? 'D தரங்கள் மட்டும் (Fe500D / Fe550D)' : 'Ductile "D" Grades Only'}
          </button>
        </div>
        <p className="text-[12.5px] text-[#4B5650]">
          {locale === 'ta'
            ? 'அனைத்து மதிப்புகளும் IS 1786:2008 & indrolasteel.in வெளியிட்ட விவரங்களை அடிப்படையாகக் கொண்டவை.'
            : 'Values reflect IS 1786:2008 minimums alongside Indrola published ranges.'}
        </p>
      </div>

      <div className="overflow-x-auto border border-[#CBD3CC] bg-white">
        <table className="w-full text-left border-collapse text-[13.5px] tabular-nums min-w-[680px]">
          <thead>
            <tr className="bg-[#141917] text-white">
              <th className="py-4 px-4 font-semibold text-[12px] uppercase tracking-[0.08em]">
                {locale === 'ta' ? 'பண்பு' : 'Specification'}
              </th>
              {grades.map((g) => (
                <th
                  key={g.slug}
                  className={cn(
                    'py-4 px-4 font-display text-[22px] tracking-[0.01em]',
                    g.featured && 'bg-[#103D20] text-[#F8CE03]'
                  )}
                >
                  {g.code}
                  {g.featured && (
                    <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 mt-0.5">
                      {locale === 'ta' ? 'முக்கிய தரம்' : 'Featured'}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E9E5]">
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Yield Stress — BIS Min (N/mm²)</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.mechanical.yieldMinBis}</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Yield Stress — Indrola Range</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4 font-semibold text-[#103D20]">{g.mechanical.yieldRangeIndrola}</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Tensile Strength — BIS Min (N/mm²)</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.mechanical.tensileMinBis}</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Tensile Strength — Indrola Range</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4 font-semibold text-[#103D20]">{g.mechanical.tensileRangeIndrola}</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Elongation % — BIS Min</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.mechanical.elongationMinBis.toFixed(1)}%</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Elongation % — Indrola Range</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4 font-semibold text-[#103D20]">{g.mechanical.elongationRangeIndrola}%</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Min TS / YS Ratio (IS 1786)</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.mechanical.tsYsRatioMinBis.toFixed(2)}</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Carbon (C) Max % (BIS / Indrola)</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.chemical.carbonMaxBis.toFixed(2)} / <strong>{g.chemical.carbonIndrola.toFixed(2)}</strong></td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Sulphur (S) Max % (BIS / Indrola)</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.chemical.sulphurMaxBis.toFixed(3)} / <strong>{g.chemical.sulphurIndrola.toFixed(3)}</strong></td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Phosphorus (P) Max % (BIS / Indrola)</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.chemical.phosphorusMaxBis.toFixed(3)} / <strong>{g.chemical.phosphorusIndrola.toFixed(3)}</strong></td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">S + P Combined Max % (BIS)</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4">{g.chemical.spCombinedMaxBis.toFixed(3)}%</td>)}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-[#F5F7F5]">Available Diameters</td>
              {grades.map((g) => <td key={g.slug} className="py-3 px-4 text-[12.5px]">6–25 mm</td>)}
            </tr>
            <tr>
              <td className="py-4 px-4 bg-[#F5F7F5]" />
              {grades.map((g) => (
                <td key={g.slug} className="py-4 px-4">
                  <Link
                    href={localizePath(`/quote?grade=${g.slug}`, locale)}
                    className="inline-block bg-[#F8CE03] hover:bg-[#F5AE08] text-[#141917] font-bold text-[12.5px] px-4 py-2 transition-colors"
                  >
                    {locale === 'ta' ? 'விலை கேட்க' : `Quote ${g.code}`}
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
