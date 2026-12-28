'use client';

import { Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import type { Locale } from '@/lib/i18n';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.49-8.42ZM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.46-4.44 9.86-9.9 9.86Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function FloatingContactActions({ locale }: { locale: Locale }) {
  const whatsappDigits = (COMPANY.whatsappNumber || '919952421031').replace(/\D/g, '');
  const prefilledText = encodeURIComponent(
    locale === 'ta'
      ? 'வணக்கம் இன்ட்ரோலா ஸ்டீல், TMT கம்பி விலை மற்றும் விவரங்கள் அறிய விரும்புகிறேன்.'
      : 'Hello Indrola Steel, I would like to enquire about TMT bars and today’s pricing.'
  );
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${prefilledText}`;

  return (
    <div
      className="fixed right-4 bottom-[68px] lg:right-6 lg:bottom-6 z-40 flex flex-col items-end gap-3 no-print"
      aria-label="Quick contact actions"
    >
      {/* Call Icon — ABOVE */}
      <a
        href={COMPANY.phoneHref}
        aria-label={
          locale === 'ta'
            ? `இன்ட்ரோலா ஸ்டீல் அழைக்கவும்: ${COMPANY.phoneDisplay}`
            : `Call Indrola Steel: ${COMPANY.phoneDisplay}`
        }
        title={`Call ${COMPANY.phoneDisplay}`}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#103D20] hover:bg-[#F8CE03] text-[#F8CE03] hover:text-[#141917] border-2 border-[#F8CE03] shadow-[0_6px_20px_rgba(11,38,21,0.38)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8CE03] focus-visible:ring-offset-2"
      >
        <Phone className="w-5 h-5" />
        <span className="pointer-events-none hidden lg:block absolute right-[60px] whitespace-nowrap bg-[#141917] text-white text-[12px] font-semibold px-3 py-1.5 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 border border-white/15 tabular-nums">
          {COMPANY.phoneDisplay}
        </span>
      </a>

      {/* WhatsApp Icon — BELOW */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          locale === 'ta'
            ? `வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும்: ${COMPANY.phoneDisplay}`
            : `Message Indrola Steel on WhatsApp: ${COMPANY.phoneDisplay}`
        }
        title={`WhatsApp ${COMPANY.phoneDisplay}`}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#1FA855] hover:bg-[#199148] text-white border-2 border-white/90 shadow-[0_6px_20px_rgba(0,0,0,0.30)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1FA855] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="w-6 h-6" />
        <span className="pointer-events-none hidden lg:block absolute right-[60px] whitespace-nowrap bg-[#141917] text-white text-[12px] font-semibold px-3 py-1.5 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 border border-white/15">
          {locale === 'ta' ? 'வாட்ஸ்அப்' : 'WhatsApp'}
        </span>
      </a>
    </div>
  );
}
