'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, RotateCcw, Printer, ArrowUpRight, Info } from 'lucide-react';
import { DIAMETER_SPECS } from '@/data/company';
import { calculateRebarSummary, type CalculatorRowInput } from '@/lib/calculator';
import { localizePath, type Locale } from '@/lib/i18n';
import { formatNumber } from '@/lib/utils';

const DEFAULT_ROWS: CalculatorRowInput[] = [
  { id: 'row-1', diameterMm: 12, lengthMeters: 12, barCount: 50 },
  { id: 'row-2', diameterMm: 16, lengthMeters: 12, barCount: 25 },
];

export function SteelCalculator({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const router = useRouter();
  const [rows, setRows] = useState<CalculatorRowInput[]>(DEFAULT_ROWS);
  const [nextId, setNextId] = useState(3);

  const summary = useMemo(() => calculateRebarSummary(rows), [rows]);

  const updateRow = (id: string, patch: Partial<CalculatorRowInput>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: `row-${nextId}`, diameterMm: 10, lengthMeters: 12, barCount: 20 },
    ]);
    setNextId((n) => n + 1);
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const reset = () => {
    setRows(DEFAULT_ROWS);
    setNextId(3);
  };

  const sendToQuote = () => {
    const qtyTonnes = summary.totalWeightTonnes.toFixed(2);
    const diams = Array.from(new Set(rows.map((r) => `${r.diameterMm}mm`))).join(',');
    const breakdown = summary.rows
      .map((r) => `${r.diameterMm}mm x ${r.barCount} bars (${r.lengthMeters}m) = ${r.totalWeightKg} kg`)
      .join('; ');
    const params = new URLSearchParams({
      qty: qtyTonnes,
      diameters: diams,
      notes: `Calculated estimate: ${breakdown} (Total: ${summary.totalWeightTonnes} MT nominal)`,
    });
    router.push(`${localizePath('/quote', locale)}?${params.toString()}`);
  };

  return (
    <div className="bg-white border border-[#CBD3CC]">
      {/* Top Bar */}
      <div className="bg-[#141917] text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F8CE03]">
            IS 1786 Nominal Weight Basis
          </p>
          <p className="text-[14px] text-[#D4DCD6]">
            {locale === 'ta'
              ? 'பல கம்பி அளவுகளைச் சேர்த்து மொத்த எடையைக் கணக்கிடுங்கள்'
              : 'Add multiple bar diameters to estimate total project weight'}
          </p>
        </div>
        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium border border-white/25 hover:border-[#F8CE03] hover:text-[#F8CE03] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {locale === 'ta' ? 'மீட்டமை' : 'Reset'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium border border-white/25 hover:border-[#F8CE03] hover:text-[#F8CE03] transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            {locale === 'ta' ? 'அச்சிடு / PDF' : 'Print / PDF'}
          </button>
        </div>
      </div>

      {/* Input Rows Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[13.5px] tabular-nums min-w-[680px]">
          <thead>
            <tr className="bg-[#F5F7F5] border-b border-[#D4DBD5] text-[11px] uppercase tracking-[0.08em] text-[#4B5650]">
              <th className="py-3 px-4 font-semibold">{locale === 'ta' ? 'விட்டம் (mm)' : 'Diameter (mm)'}</th>
              <th className="py-3 px-4 font-semibold">{locale === 'ta' ? 'நீளம் (m)' : 'Length / Bar (m)'}</th>
              <th className="py-3 px-4 font-semibold">{locale === 'ta' ? 'கம்பிகள்' : 'No. of Bars'}</th>
              <th className="py-3 px-4 font-semibold">{locale === 'ta' ? 'கிலோ/மீ' : 'Nominal (kg/m)'}</th>
              <th className="py-3 px-4 font-semibold">{locale === 'ta' ? 'ஒரு கம்பி எடை' : 'Per Bar (kg)'}</th>
              <th className="py-3 px-4 font-semibold text-[#103D20]">{locale === 'ta' ? 'மொத்த எடை (kg)' : 'Total (kg)'}</th>
              <th className="py-3 px-4 font-semibold text-right no-print" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E9E5]">
            {summary.rows.map((row) => (
              <tr key={row.id} className="hover:bg-[#FAFBF9]">
                <td className="py-3 px-4">
                  <select
                    aria-label="Bar diameter in millimetres"
                    value={row.diameterMm}
                    onChange={(e) => updateRow(row.id, { diameterMm: Number(e.target.value) })}
                    className="w-28 border border-[#C8D1CA] bg-white px-2.5 py-2 font-semibold text-[#141917] focus:border-[#103D20] outline-none"
                  >
                    {DIAMETER_SPECS.map((d) => (
                      <option key={d.mm} value={d.mm}>
                        {d.mm} mm
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-3 px-4">
                  <input
                    aria-label="Bar length in metres"
                    type="number"
                    min={0.5}
                    max={24}
                    step={0.5}
                    value={row.lengthMeters}
                    onChange={(e) => updateRow(row.id, { lengthMeters: Number(e.target.value) })}
                    className="w-24 border border-[#C8D1CA] bg-white px-2.5 py-2 text-[#141917] focus:border-[#103D20] outline-none"
                  />
                </td>
                <td className="py-3 px-4">
                  <input
                    aria-label="Number of bars"
                    type="number"
                    min={0}
                    max={100000}
                    step={1}
                    value={row.barCount}
                    onChange={(e) => updateRow(row.id, { barCount: Number(e.target.value) })}
                    className="w-24 border border-[#C8D1CA] bg-white px-2.5 py-2 text-[#141917] focus:border-[#103D20] outline-none"
                  />
                </td>
                <td className="py-3 px-4 text-[#4B5650]">
                  {row.nominalWeightKgPerM.toFixed(3)}
                  {!compact && (
                    <span className="block text-[11px] text-[#7A877F]">
                      D²/162 ≈ {row.theoreticalD2Over162KgPerM.toFixed(3)}
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 font-medium">{formatNumber(row.weightPerBarKg, 2)} kg</td>
                <td className="py-3 px-4 font-bold text-[#103D20] text-[15px]">
                  {formatNumber(row.totalWeightKg, 2)} kg
                  <span className="block text-[11px] font-normal text-[#5B6760]">
                    {row.totalWeightTonnes.toFixed(3)} MT
                  </span>
                </td>
                <td className="py-3 px-4 text-right no-print">
                  <button
                    type="button"
                    onClick={() => removeRow(row.id)}
                    disabled={rows.length === 1}
                    aria-label="Remove diameter row"
                    className="p-2 text-[#6B7670] hover:text-red-700 disabled:opacity-30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Row + Summary Strip */}
      <div className="p-5 sm:p-7 border-t border-[#D4DBD5] bg-[#F5F7F5] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={addRow}
            className="no-print inline-flex items-center gap-2 border border-[#103D20] text-[#103D20] hover:bg-[#103D20] hover:text-white font-semibold text-[13px] px-4 py-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            {locale === 'ta' ? 'மற்றொரு அளவைச் சேர்' : 'Add Another Diameter'}
          </button>

          <button
            type="button"
            onClick={sendToQuote}
            className="no-print inline-flex items-center gap-2 bg-[#F8CE03] hover:bg-[#F5AE08] text-[#141917] font-bold text-[13.5px] px-5 py-2.5 transition-colors rib-chamfer-tr"
          >
            {locale === 'ta' ? 'இந்த எடைக்கு விலை கேட்க' : 'Request Quote with Quantities'}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Totals Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
          <div className="bg-white border border-[#D4DBD5] p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B5650]">
              {locale === 'ta' ? 'மொத்த கம்பிகள்' : 'Total Bars'}
            </p>
            <p className="font-display text-[32px] font-bold text-[#141917] leading-none mt-1.5">
              {summary.totalBars.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-white border border-[#D4DBD5] p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B5650]">
              {locale === 'ta' ? 'மொத்த எடை (கிலோ)' : 'Nominal Weight (kg)'}
            </p>
            <p className="font-display text-[32px] font-bold text-[#103D20] leading-none mt-1.5">
              {formatNumber(summary.totalWeightKg, 1)}
            </p>
          </div>
          <div className="bg-[#103D20] text-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F8CE03]">
              {locale === 'ta' ? 'மொத்த எடை (டன்)' : 'Metric Tonnes (MT)'}
            </p>
            <p className="font-display text-[32px] font-bold leading-none mt-1.5">
              {summary.totalWeightTonnes.toFixed(3)}
            </p>
          </div>
          <div className="bg-white border border-[#D4DBD5] p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B5650]">
              {locale === 'ta' ? 'அனுமதிக்கப்பட்ட வரம்பு' : 'IS Tolerance Band'}
            </p>
            <p className="text-[15px] font-bold text-[#141917] mt-2 leading-tight">
              {formatNumber(summary.minToleranceTotalKg, 0)} – {formatNumber(summary.maxToleranceTotalKg, 0)} kg
            </p>
            <p className="text-[11px] text-[#5B6760] mt-0.5">
              D²/162 approx: {formatNumber(summary.theoreticalTotalKg, 1)} kg
            </p>
          </div>
        </div>

        {/* Honest Disclaimer */}
        <p className="flex items-start gap-2 text-[12px] text-[#4B5650] leading-relaxed">
          <Info className="w-4 h-4 text-[#2F5E2B] shrink-0 mt-0.5" />
          <span>
            {locale === 'ta'
              ? 'குறிப்பு: இக்கணக்கீட்டாளர் IS 1786 நிலையான எடைகளின் அடிப்படையில் தோராயமான பொருள் எடையை மட்டுமே காட்டுகிறது. இது உங்கள் கட்டிடத்திற்கான கட்டமைப்பு வடிவமைப்பையோ (Structural Design) அல்லது கம்பி தேவையையோ தீர்மானிக்காது. D²/162 என்பது தோராயமான பொறியியல் சூத்திரமாகும்; சிறு தசம வேறுபாடுகள் இருக்கலாம்.'
              : 'Disclaimer: This calculator estimates approximate material weights using published nominal weights per metre (and compares the D²/162 approximation). It does not determine structural reinforcement design or Bar Bending Schedules. Consult a licensed structural engineer for project quantities.'}
          </span>
        </p>
      </div>
    </div>
  );
}
