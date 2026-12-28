# Indrola Steel — Client Handoff & Outstanding Assets Checklist

Before pointing the live domain (`indrolasteel.in`) to this production build, collect and verify the following items from Indrola Steel Rolling Mills India Private Limited management:

## 1. Brand & Visual Assets
- [ ] **Original vector master logo** (`.svg`, `.ai`, `.eps`, or transparent PNG ≥ 2000px wide) — both standalone oval mark and `SINCE 2003` lockup.
- [ ] **Authentic photography shoot** from #28, Maniyakaranpalayam, Idigarai, Coimbatore:
  - Melting furnace & billet handling
  - Rolling mill stands & CNC rib notching line
  - Quenching box & cooling bed
  - In-house testing lab (UTM tensile machine, spectrometer, bend/rebend rig)
  - Finished rebar bundles with yellow Indrola product tags & dispatch yard
  - Macro close-up showing the exact embossed brand mark on Fe550D / Fe500D bars
- [ ] **Verified leadership portraits** & factory walkthrough video (if desired on About/Manufacturing).

## 2. Certifications & Technical Verification
- [ ] **Current BIS Licence PDF** for `CM/L - 0006545274` (confirm active validity date, manufacturing premises address, grades & diameter range covered under IS 1786:2008).
- [ ] **Confirmation on IS 2830:2012** scope (billets/ingots) — whether Indrola holds a separate active licence or procures/uses conforming feedstock.
- [ ] **Sample Mill Test Certificate (MTC)** for Fe500, Fe500D, Fe550, Fe550D (used to confirm published typical ranges and optionally offer a redacted sample PDF download).
- [ ] **Downloadable Product Brochure PDF** & technical datasheet PDFs (currently omitted from fake download links until authentic files are supplied).
- [ ] Any active **ISO 9001 / ISO 14001 / OHSAS** certificates (if held).

## 3. Commercial & Channel Information
- [ ] **Verified Authorised Dealer Master CSV** (Dealer Name, State, District, City, PIN code, Phone, Address, Google Maps URL) to switch the Dealer page from enquiry mode to live map/filter mode.
- [ ] **Confirmation on WhatsApp Business status** for `+91 99524 21031` (or separate WhatsApp number) before enabling `wa.me` links.
- [ ] **Official social media URLs** — confirm exact active handles for Instagram, Facebook, YouTube, and LinkedIn.
- [ ] **Dedicated corporate domain emails** (e.g., `sales@indrolasteel.in`, `info@indrolasteel.in`) or confirm retaining `indrolasteel@gmail.com`.

## 4. Production Environment Credentials
- [ ] Configure `RESEND_API_KEY` or SMTP credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) and `ENQUIRY_TO_EMAIL` in Vercel / hosting env vars.
- [ ] Optional: Set `DATABASE_URL` (PostgreSQL) if persistent lead storage is required in addition to email delivery.
- [ ] Confirm `NEXT_PUBLIC_SITE_URL=https://indrolasteel.in`.
- [ ] Verify domain DNS, SSL, and 301 redirect `/home/` → `/` prior to launch.
