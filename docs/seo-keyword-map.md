# Indrola Steel — SEO, AEO, GEO & URL Architecture Map

> **Target Engines:** Google Search, Google AI Overviews, ChatGPT Search, Gemini, Perplexity, Claude.

---

## 1. Keyword Strategy (English & Tamil)

### Primary Brand Keywords
- `Indrola Steel`
- `Indrola TMT` / `Indrola TMT Bars`
- `Indrola Steel Coimbatore`
- `Indrola 550D` / `Indrola Fe550D TMT bars`
- `Indrola Steel Rolling Mills India Private Limited`
- `Indrola TMT price` / `Indrola Steel price today` (maps to Quote / Get Today's Price page — **no fabricated rates**)

### Commercial & Regional Keywords
- `TMT bars in Coimbatore` → `/`, `/products`
- `TMT steel manufacturer in Coimbatore` → `/about`, `/manufacturing`
- `TMT bar manufacturer in Tamil Nadu` → `/`, `/about`
- `Fe550D TMT bars in Tamil Nadu` → `/products/fe550d`
- `Fe500D TMT bars` → `/products/fe500d`
- `Fe500 TMT bars` / `Fe550 TMT bars` → `/products/fe500`, `/products/fe550`
- `TMT bar suppliers in Coimbatore` / `TMT steel dealers near me` → `/dealers`

### Technical & Informational Keywords (AEO / AI Overview Targets)
- `TMT steel weight calculator` → `/calculator`
- `12mm steel rod weight` / `16mm steel rod weight` → `/calculator`, `/knowledge/tmt-bar-weight-chart-6mm-to-25mm`
- `Fe500D vs Fe550D` → `/products/compare`, `/knowledge/fe500-vs-fe500d-vs-fe550-vs-fe550d`
- `Understanding IS 1786` → `/knowledge/understanding-is-1786`
- `How TMT steel bars are manufactured` → `/tmt-technology`, `/knowledge/how-tmt-bars-are-manufactured`
- `How to verify ISI marking on TMT bars` → `/knowledge/how-to-verify-isi-marking`
- `Steel mill test certificate MTC` → `/knowledge/understanding-mill-test-certificates`
- `TMT steel price factors Tamil Nadu` → `/knowledge/factors-affecting-tmt-prices-tamil-nadu`
- `How to store TMT bars at site` → `/knowledge/how-to-store-tmt-bars-on-site`

### Tamil-Language Search Targets (தமிழ் SEO)
- `கோவையில் TMT கம்பி விலை` (TMT steel price in Coimbatore)
- `வீடு கட்ட எந்த கம்பி சிறந்தது` (Best steel bar for house construction)
- `Fe500D மற்றும் Fe550D வித்தியாசம்` (Difference between Fe500D and Fe550D)
- `12mm TMT கம்பி எடை எவ்வளவு` (Weight of 12mm TMT bar)
- `கம்பியின் தரத்தை கண்டுபிடிப்பது எப்படி` (How to verify TMT bar quality)
- `TMT கம்பி எடை கணக்கிடுதல்` (TMT steel weight calculation)

---

## 2. Structured Data (JSON-LD) Implementation

| Schema Type | Pages | Key Facts Included |
|---|---|---|
| `Organization` / `LocalBusiness` (`Manufacturer`) | Global layout | Legal name, brand name, CIN identifier, foundingDate `2003-04-16`, Idigarai Coimbatore address, phone `+91 99524 21031`, email `indrolasteel@gmail.com` |
| `Product` | `/products/fe500`, `/products/fe500d`, `/products/fe550`, `/products/fe550d` | Name, brand, material, category, standard `IS 1786:2008`, mechanical properties (`additionalProperty`). **No fake `Offer` prices or fake `AggregateRating` reviews.** |
| `FAQPage` | `/faq`, product pages | Real technical Q&As on IS 1786, bar weight, quoting, BIS verification |
| `Article` | `/knowledge/[slug]` | Headline, author (`Indrola Steel Technical Team`), datePublished, publisher |
| `BreadcrumbList` | All inner pages | Exact hierarchical navigation trail |

---

## 3. URL Migration & 301 Redirect Mapping

Existing live site (`https://indrolasteel.in/`) only has:
- `/` (page `65`, slug `home-2`) → preserved at `/`
- `/home/` (page `11`) → 301 redirect to `/`
- Anchor sections (`#about`, `#infrastructure`, `#quality`, `#contact`) → mapped cleanly to `/about`, `/manufacturing`, `/quality`, `/contact`
- `hreflang` alternates: `en-IN` (primary routes) and `ta-IN` (complete Tamil route mirror under `/ta/...` or language-aware routes — implemented via dedicated `/ta` localized mirror & persistent locale switcher so search engines can crawl both languages independently).
