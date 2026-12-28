# Indrola Steel — Corporate Website

Production-ready corporate website for **Indrola Steel Rolling Mills India Private Limited**, Coimbatore, Tamil Nadu, India.

Built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Zod**, featuring full **English (`en-IN`)** and **Tamil (`ta-IN`)** localization, interactive product specification sheets, a multi-row IS 1786 steel weight calculator, interactive TMT microstructure cross-section, and validated enquiry workflows.

## Key Features
- **Authentic Brand Identity:** Pixel-sampled directly from original Indrola oval logos (`#2F5E2B` Indrola Green, `#103D20` Deep Forest, `#F8CE03` Brand Yellow, `#F5AE08` Logo Gold). Original PNG logos preserved without alteration.
- **Complete Architecture:** Home, About, Manufacturing Infrastructure, TMT Technology, Products Overview, dedicated Fe500 / Fe500D / Fe550 / Fe550D pages, Grade Comparison, Technical Specifications, Quality Assurance, Certifications & BIS Verification, Applications, Steel Weight Calculator, Dealer Enquiry, Become a Dealer, Knowledge Centre (12 original guides), FAQ, Gallery, Downloads, Careers, Contact, Request a Quote, Privacy Policy, Terms of Use, Custom 404 — **mirrored in both English and Tamil (`/ta/...`)**.
- **Interactive Steel Weight Calculator:** Multi-row estimator using published IS 1786 nominal weights per metre (6 mm – 25 mm) alongside `D²/162` comparison, tolerance range, print/PDF export, and one-click pre-fill to Request a Quote.
- **Factual Integrity:** Zero fabricated dealer counts, prices, project names, awards, or unverified certificates. See `/docs/indrola-brand-research.md` and `/docs/client-handoff-checklist.md`.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` (English) or `http://localhost:3000/ta` (Tamil).

## Verification Commands

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint
npm run build       # Production build
npm start           # Serve built app locally
```

## Documentation (`/docs`)
- [`docs/indrola-brand-research.md`](./docs/indrola-brand-research.md) — Verified company data, specs, pixel color samples, audit of `indrolasteel.in`, and excluded claims.
- [`docs/competitor-analysis.md`](./docs/competitor-analysis.md) — Benchmark analysis of Tata Tiscon, JSW Neosteel, Tata Steel, Jindal Panther, AMMAN-TRY, Agni Steels, and TN peers.
- [`docs/brand-guidelines.md`](./docs/brand-guidelines.md) — Colour tokens, contrast compliance, typography, and diagonal rib graphic language.
- [`docs/seo-keyword-map.md`](./docs/seo-keyword-map.md) — English & Tamil keyword strategy, JSON-LD schema map, and 301 redirect mapping.
- [`docs/asset-register.md`](./docs/asset-register.md) — Complete origin, licensing, and replacement tracker for all imagery and logos.
- [`docs/client-handoff-checklist.md`](./docs/client-handoff-checklist.md) — Items required from Indrola management prior to pointing the live domain.

## Deployment (Vercel / Node.js)
1. Push repository to GitHub/GitLab.
2. Import project in Vercel (auto-detects Next.js).
3. Configure environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`).
4. Note: `/api/enquiry` validates all submissions server-side with Zod + honeypot + rate limiting. When `RESEND_API_KEY` is unset, it honestly returns a reference receipt marked `pending_integration` rather than faking email delivery.
5. Do **not** overwrite the live domain or change DNS until the items in `docs/client-handoff-checklist.md` (especially vector logos, verified dealer CSV, and active BIS certificate PDF) are confirmed.
