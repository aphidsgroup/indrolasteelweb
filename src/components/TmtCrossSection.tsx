'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type ZoneKey = 'rim' | 'transition' | 'core' | 'ribs';

const ZONES: Record<
  ZoneKey,
  {
    color: string;
    labelEn: string;
    labelTa: string;
    microEn: string;
    microTa: string;
    roleEn: string;
    roleTa: string;
  }
> = {
  rim: {
    color: '#F8CE03',
    labelEn: 'Outer Hardened Rim',
    labelTa: 'கடினமான வெளிப்புற அடுக்கு',
    microEn: 'Tempered Martensite',
    microTa: 'டெம்பர்ட் மார்டென்சைட்',
    roleEn:
      'Formed by rapid water-spray quenching immediately after rolling and tempered by residual core heat. Delivers surface strength and resistance to bending damage.',
    roleTa:
      'ரோலிங்கிற்குப் பிறகு உடனடி நீர் குளிரூட்டலால் உருவாகி, உட்புற வெப்பத்தால் மென்மையாக்கப்படும் அடுக்கு. மேற்பரப்பு வலிமையை வழங்குகிறது.',
  },
  transition: {
    color: '#8EA396',
    labelEn: 'Transition Zone',
    labelTa: 'இடைநிலை மண்டலம்',
    microEn: 'Bainite / Mixed Structure',
    microTa: 'கலப்பு நுண்கட்டமைப்பு',
    roleEn:
      'Bridges the harder outer layer and softer inner core smoothly, avoiding sharp internal stress boundaries during bending or load transfer.',
    roleTa:
      'கடினமான வெளிப்புறத்தையும் மென்மையான உட்புறத்தையும் சீராக இணைத்து அழுத்த மாற்றங்களைச் சமன் செய்கிறது.',
  },
  core: {
    color: '#3D7438',
    labelEn: 'Ductile Inner Core',
    labelTa: 'நெகிழ்வான உட்புற மையம்',
    microEn: 'Ferrite–Pearlite',
    microTa: 'ஃபெரைட்–பியர்லைட்',
    roleEn:
      'Cools gradually in open air on the cooling bed. Gives the bar its elongation, weldability, and ability to bend and re-bend without brittle fracture.',
    roleTa:
      'கூலிங் பெட்டில் காற்றில் மெதுவாகக் குளிர்வதால் உருவாகும் பகுதி. நீட்சித்திறன், வெல்டிங் மற்றும் வளைவுத்திறனைத் தருகிறது.',
  },
  ribs: {
    color: '#F5AE08',
    labelEn: 'Transverse & Longitudinal Ribs',
    labelTa: 'குறுக்கு மற்றும் நீள வரி வடிவங்கள்',
    microEn: 'CNC-Cut Finishing Roll Grooves',
    microTa: 'CNC பள்ளங்கள் மூலம் உருவாக்கப்பட்டவை',
    roleEn:
      'Precision-grooved ribs create mechanical interlock with surrounding concrete, reducing slippage and improving load transfer in reinforced members.',
    roleTa:
      'கான்கிரீட்டுடன் உறுதியான பிடிப்பை ஏற்படுத்தி கம்பி வழுக்குவதைக் குறைக்க உதவுகின்றன.',
  },
};

export function TmtCrossSection({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<ZoneKey>('rim');
  const zone = ZONES[active];

  return (
    <div className="bg-[#0F1B15] text-white border border-white/12 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Interactive Technical SVG */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <svg
          viewBox="0 0 380 340"
          className="w-full max-w-[360px] h-auto"
          role="img"
          aria-label="Interactive metallurgical cross-section of a TMT steel bar"
        >
          <defs>
            <radialGradient id="coreGrad" cx="45%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#466F41" />
              <stop offset="100%" stopColor="#264225" />
            </radialGradient>
            <radialGradient id="transGrad" cx="50%" cy="50%" r="50%">
              <stop offset="68%" stopColor="#3B4540" />
              <stop offset="100%" stopColor="#5D6B64" />
            </radialGradient>
            <radialGradient id="rimGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#A6B0AB" />
              <stop offset="45%" stopColor="#626D67" />
              <stop offset="100%" stopColor="#2B322F" />
            </radialGradient>
          </defs>

          {/* Subtle blueprint crosshair */}
          <line x1="20" y1="170" x2="360" y2="170" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
          <line x1="190" y1="18" x2="190" y2="322" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />

          {/* Longitudinal Ribs (left & right) */}
          <g
            className="cursor-pointer transition-opacity"
            onClick={() => setActive('ribs')}
            opacity={active === 'ribs' ? 1 : 0.72}
          >
            <rect
              x="54"
              y="156"
              width="24"
              height="28"
              rx="2"
              fill={active === 'ribs' ? '#F8CE03' : '#85918A'}
              stroke="#141917"
              strokeWidth="2"
            />
            <rect
              x="302"
              y="156"
              width="24"
              height="28"
              rx="2"
              fill={active === 'ribs' ? '#F8CE03' : '#85918A'}
              stroke="#141917"
              strokeWidth="2"
            />
          </g>

          {/* Outer Tempered Martensite Rim */}
          <circle
            cx="190"
            cy="170"
            r="120"
            fill="url(#rimGrad)"
            stroke={active === 'rim' ? '#F8CE03' : 'rgba(255,255,255,0.3)'}
            strokeWidth={active === 'rim' ? '4' : '1.5'}
            className="cursor-pointer transition-all"
            onClick={() => setActive('rim')}
          />

          {/* Transition Zone */}
          <circle
            cx="190"
            cy="170"
            r="95"
            fill="url(#transGrad)"
            stroke={active === 'transition' ? '#F8CE03' : 'rgba(255,255,255,0.35)'}
            strokeWidth={active === 'transition' ? '3.5' : '1.2'}
            strokeDasharray="6 4"
            className="cursor-pointer transition-all"
            onClick={() => setActive('transition')}
          />

          {/* Ductile Ferrite-Pearlite Core */}
          <circle
            cx="190"
            cy="170"
            r="73"
            fill="url(#coreGrad)"
            stroke={active === 'core' ? '#F8CE03' : 'rgba(255,255,255,0.4)'}
            strokeWidth={active === 'core' ? '3.5' : '1.2'}
            className="cursor-pointer transition-all"
            onClick={() => setActive('core')}
          />

          {/* Center label */}
          <text
            x="190"
            y="165"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            letterSpacing="1.6"
          >
            {locale === 'ta' ? 'உட்புறம்' : 'CORE'}
          </text>
          <text
            x="190"
            y="183"
            textAnchor="middle"
            fill="#D4E3D7"
            fontSize="10"
          >
            Ferrite–Pearlite
          </text>

          {/* Scale annotation */}
          <line x1="255" y1="312" x2="325" y2="312" stroke="#F8CE03" strokeWidth="2" />
          <line x1="255" y1="306" x2="255" y2="318" stroke="#F8CE03" strokeWidth="1.5" />
          <line x1="325" y1="306" x2="325" y2="318" stroke="#F8CE03" strokeWidth="1.5" />
          <text x="290" y="330" textAnchor="middle" fill="#B8C0C5" fontSize="10" letterSpacing="1">
            Ø 6–25 mm REF.
          </text>
        </svg>
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#9EB0A4] mt-2">
          {locale === 'ta'
            ? 'அடுக்குகளைத் தேர்வு செய்து பார்க்க கிளிக் செய்யவும்'
            : 'Select a zone on the diagram or buttons'}
        </p>
      </div>

      {/* Zone Inspector Panel */}
      <div className="lg:col-span-6 space-y-5 relative z-10">
        <div className="grid grid-cols-2 gap-2.5">
          {(['rim', 'transition', 'core', 'ribs'] as ZoneKey[]).map((key) => {
            const isActive = active === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(key)}
                className={cn(
                  'relative z-10 cursor-pointer text-left px-3.5 py-2.5 border text-[12.5px] font-semibold transition-all pointer-events-auto',
                  isActive
                    ? 'bg-[#F8CE03] text-[#141917] border-[#F8CE03]'
                    : 'bg-white/5 text-white/90 border-white/20 hover:border-[#F8CE03]/70 hover:bg-white/10'
                )}
              >
                {locale === 'ta' ? ZONES[key].labelTa : ZONES[key].labelEn}
              </button>
            );
          })}
        </div>

        <div className="border-t border-white/15 pt-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 -skew-x-12" style={{ backgroundColor: zone.color }} />
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#F8CE03] font-bold">
              {locale === 'ta' ? zone.microTa : zone.microEn}
            </span>
          </div>
          <h3 className="font-display text-[28px] sm:text-[32px] font-bold leading-tight uppercase">
            {locale === 'ta' ? zone.labelTa : zone.labelEn}
          </h3>
          <p className="text-[14.5px] leading-relaxed text-[#CBD6CE]">
            {locale === 'ta' ? zone.roleTa : zone.roleEn}
          </p>
        </div>

        <p className="text-[12px] text-[#8FA195] border-l-2 border-[#2F5E2B] pl-3">
          {locale === 'ta'
            ? 'குறிப்பு: இது பொதுவான TMT உலோகவியல் கட்டமைப்பு விளக்கப் படமாகும்.'
            : 'Schematic illustration of composite TMT bar microstructure (general metallurgical education).'}
        </p>
      </div>
    </div>
  );
}
