'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { COMPANY } from '@/data/company';

export type EnquiryType =
  | 'quote'
  | 'general'
  | 'dealer'
  | 'become-dealer'
  | 'bulk'
  | 'technical'
  | 'careers';

interface EnquiryFormProps {
  locale: Locale;
  type: EnquiryType;
  defaultGrade?: string;
  defaultQty?: string;
  defaultDiameters?: string[];
  defaultNotes?: string;
}

const ALL_DIAMETERS = ['6mm', '8mm', '10mm', '12mm', '16mm', '20mm', '25mm'];
const GRADES = ['Fe550D', 'Fe500D', 'Fe550', 'Fe500', 'Not sure — Advise'];

export function EnquiryForm({
  locale,
  type,
  defaultGrade = 'Fe550D',
  defaultQty = '',
  defaultDiameters = [],
  defaultNotes = '',
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [customerType, setCustomerType] = useState(
    type === 'become-dealer' ? 'Dealer / Distributor' : 'Homeowner'
  );
  const [state, setState] = useState('Tamil Nadu');
  const [district, setDistrict] = useState('Coimbatore');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [grade, setGrade] = useState(defaultGrade);
  const [selectedDiameters, setSelectedDiameters] = useState<string[]>(defaultDiameters);
  const [quantityMt, setQuantityMt] = useState(defaultQty);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [message, setMessage] = useState(defaultNotes);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    delivered: boolean;
    mode: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (defaultNotes && !message) setMessage(defaultNotes);
    if (defaultQty && !quantityMt) setQuantityMt(defaultQty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultNotes, defaultQty]);

  const toggleDiameter = (d: string) => {
    setSelectedDiameters((prev) =>
      prev.includes(d) ? prev.filter((item) => item !== d) : [...prev, d]
    );
  };

  const showSteelFields = type === 'quote' || type === 'bulk';
  const showLocationFields = type !== 'careers';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !phone.trim()) {
      setErrorMsg(
        locale === 'ta'
          ? 'பெயர் மற்றும் தொலைபேசி எண் அவசியம்.'
          : 'Please provide your full name and mobile number.'
      );
      return;
    }
    if (!consent) {
      setErrorMsg(
        locale === 'ta'
          ? 'தொடர்பு கொள்ள அனுமதிப் பெட்டியைத் தேர்வு செய்யவும்.'
          : 'Please confirm the privacy consent checkbox to submit.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          company: company.trim(),
          customerType,
          state,
          district,
          city: city.trim(),
          pincode: pincode.trim(),
          grade: showSteelFields ? grade : undefined,
          diameters: showSteelFields ? selectedDiameters : undefined,
          quantityMt: showSteelFields ? quantityMt.trim() : undefined,
          deliveryDate: showSteelFields ? deliveryDate : undefined,
          message: message.trim(),
          consent,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Submission failed. Please call our sales desk directly.');
      } else {
        setReceipt(data);
      }
    } catch {
      setErrorMsg(
        `Unable to reach the server. Please call ${COMPANY.phoneDisplay} or email ${COMPANY.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div className="bg-white border-2 border-[#2F5E2B] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-[#2F5E2B] shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F5E2B]">
              {receipt.delivered
                ? locale === 'ta'
                  ? 'விண்ணப்பம் அனுப்பப்பட்டது'
                  : 'Enquiry Dispatched'
                : locale === 'ta'
                  ? 'விண்ணப்பம் பதிவு செய்யப்பட்டது (அமைப்பு நிலுவை)'
                  : 'Enquiry Validated — Email Integration Pending'}
            </p>
            <h3 className="font-display text-[28px] font-bold text-[#141917] leading-tight mt-1">
              {locale === 'ta' ? `குறிப்பு எண்: ${receipt.referenceId}` : `Reference: ${receipt.referenceId}`}
            </h3>
          </div>
        </div>
        <p className="text-[14.5px] leading-relaxed text-[#3E4943]">{receipt.message}</p>
        {!receipt.delivered && (
          <div className="bg-[#FFF9DB] border border-[#F5AE08] p-4 text-[13px] text-[#3A2E00] leading-relaxed">
            <strong>Direct contact recommended:</strong> Live email credentials are not configured in this
            deployment environment. Please also reach us at{' '}
            <a href={COMPANY.phoneHref} className="font-bold underline">{COMPANY.phoneDisplay}</a> or{' '}
            <a href={`mailto:${COMPANY.email}`} className="font-bold underline">{COMPANY.email}</a>{' '}
            quoting reference <strong>{receipt.referenceId}</strong>.
          </div>
        )}
        <button
          type="button"
          onClick={() => setReceipt(null)}
          className="text-[13px] font-semibold text-[#103D20] underline underline-offset-4"
        >
          {locale === 'ta' ? 'மற்றொரு விண்ணப்பம் அனுப்பவும்' : 'Submit another enquiry'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#CBD3CC] p-6 sm:p-8 space-y-5" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {errorMsg && (
        <div role="alert" className="flex items-start gap-2.5 bg-red-50 border border-red-300 text-red-900 p-3.5 text-[13.5px]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={locale === 'ta' ? 'முழு பெயர் *' : 'Full Name *'}>
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={locale === 'ta' ? 'எ.கா. கார்த்திக் குமார்' : 'e.g. Karthik Kumar'}
            className="form-input"
          />
        </Field>
        <Field label={locale === 'ta' ? 'கைபேசி எண் *' : 'Mobile Number *'}>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="form-input tabular-nums"
          />
        </Field>
        <Field label={locale === 'ta' ? 'மின்னஞ்சல்' : 'Email Address'}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="form-input"
          />
        </Field>
        <Field label={locale === 'ta' ? 'நிறுவனம் / திட்டம்' : 'Company / Project Name'}>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={locale === 'ta' ? 'விருப்பத்திற்குரியது' : 'Optional'}
            className="form-input"
          />
        </Field>
      </div>

      {showLocationFields && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Field label={locale === 'ta' ? 'வாடிக்கையாளர் வகை' : 'Customer Type'}>
            <select value={customerType} onChange={(e) => setCustomerType(e.target.value)} className="form-input">
              <option value="Homeowner">Homeowner / Individual</option>
              <option value="Contractor / Builder">Contractor / Builder</option>
              <option value="Engineer / Architect">Engineer / Architect</option>
              <option value="Dealer / Distributor">Dealer / Distributor</option>
              <option value="Industrial Procurement">Industrial / Procurement</option>
            </select>
          </Field>
          <Field label={locale === 'ta' ? 'மாநிலம்' : 'State'}>
            <input type="text" value={state} onChange={(e) => setState(e.target.value)} className="form-input" />
          </Field>
          <Field label={locale === 'ta' ? 'மாவட்டம் / நகரம்' : 'District / City'}>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="Coimbatore"
              className="form-input"
            />
          </Field>
          <Field label={locale === 'ta' ? 'அஞ்சல் குறியீடு (PIN)' : 'PIN Code'}>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
              placeholder="641022"
              className="form-input tabular-nums"
            />
          </Field>
        </div>
      )}

      {showLocationFields && type === 'dealer' && (
        <Field label={locale === 'ta' ? 'பகுதி / ஊர்' : 'Locality / Town'}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Peelamedu, Pollachi, Tiruppur"
            className="form-input"
          />
        </Field>
      )}

      {showSteelFields && (
        <div className="space-y-4 pt-2 border-t border-[#E4E9E5]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label={locale === 'ta' ? 'தேவையான தரம்' : 'Required Grade'}>
              <select value={grade} onChange={(e) => setGrade(e.target.value)} className="form-input">
                {GRADES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </Field>
            <Field label={locale === 'ta' ? 'அளவு (மெட்ரிக் டன்)' : 'Approx. Quantity (MT)'}>
              <input
                type="text"
                value={quantityMt}
                onChange={(e) => setQuantityMt(e.target.value)}
                placeholder="e.g. 5 MT"
                className="form-input tabular-nums"
              />
            </Field>
            <Field label={locale === 'ta' ? 'தேவைப்படும் தேதி' : 'Expected Delivery Date'}>
              <input
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="form-input tabular-nums"
              />
            </Field>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#3E4943] mb-2">
              {locale === 'ta' ? 'தேவையான கம்பி அளவுகள்' : 'Required Diameters (optional)'}
            </p>
            <div className="flex flex-wrap gap-2">
              {ALL_DIAMETERS.map((d) => {
                const selected = selectedDiameters.includes(d);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleDiameter(d)}
                    className={`px-3 py-1.5 text-[12.5px] font-semibold border transition-colors tabular-nums ${
                      selected
                        ? 'bg-[#103D20] text-[#F8CE03] border-[#103D20]'
                        : 'bg-[#F5F7F5] text-[#141917] border-[#CBD3CC] hover:border-[#103D20]'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <Field label={locale === 'ta' ? 'கூடுதல் விவரங்கள்' : 'Project / Enquiry Details'}>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            locale === 'ta'
              ? 'விநியோக இடம், அளவு அல்லது தொழில்நுட்பக் கேள்விகளைப் பகிரவும்...'
              : 'Share delivery location, quantities, or technical questions...'
          }
          className="form-input resize-y"
        />
      </Field>

      <label className="flex items-start gap-2.5 text-[13px] text-[#3E4943] cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 accent-[#103D20] w-4 h-4 shrink-0"
        />
        <span>
          {locale === 'ta'
            ? 'எனது விண்ணப்பத்திற்குப் பதிலளிக்க இந்த விவரங்களைப் பயன்படுத்த இன்ட்ரோலா ஸ்டீல் நிறுவனத்திற்கு அனுமதி அளிக்கிறேன்.'
            : 'I agree that Indrola Steel may contact me by phone or email solely to respond to this enquiry, in line with the Privacy Policy.'}
        </span>
      </label>

      <div className="pt-1 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-[#F8CE03] hover:bg-[#F5AE08] disabled:opacity-60 text-[#141917] font-bold text-[14px] px-7 py-3.5 transition-colors rib-chamfer-tr"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          {submitting
            ? locale === 'ta'
              ? 'அனுப்புகிறது...'
              : 'Submitting...'
            : locale === 'ta'
              ? 'விண்ணப்பத்தை அனுப்பவும்'
              : 'Submit Enquiry'}
        </button>
        <span className="text-[12.5px] text-[#4B5650]">
          {locale === 'ta' ? 'அல்லது நேரடியாக அழைக்கவும்:' : 'Or call directly:'}{' '}
          <a href={COMPANY.phoneHref} className="font-semibold text-[#103D20] tabular-nums hover:underline">
            {COMPANY.phoneDisplay}
          </a>
        </span>
      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          border: 1px solid #C6CFC8;
          background: #FFFFFF;
          padding: 0.625rem 0.75rem;
          font-size: 14px;
          color: #141917;
          outline: none;
          transition: border-color 0.15s ease;
        }
        .form-input:focus {
          border-color: #103D20;
          box-shadow: 0 0 0 1px #103D20;
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#3E4943]">
        {label}
      </span>
      {children}
    </label>
  );
}
