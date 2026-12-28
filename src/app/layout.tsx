import type { Metadata } from 'next';
import { Barlow_Condensed, IBM_Plex_Sans, Noto_Sans_Tamil } from 'next/font/google';
import './globals.css';
import { COMPANY } from '@/data/company';
import { getSiteUrl } from '@/lib/utils';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-tamil',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Indrola Steel | Fe550D, Fe500D, Fe550 & Fe500 TMT Bars — Coimbatore',
    template: '%s | Indrola Steel Coimbatore',
  },
  description:
    'Indrola Steel Rolling Mills India Private Limited — Manufacturing IS 1786:2008 TMT reinforcement bars (Fe500, Fe500D, Fe550, Fe550D, 6–25 mm) in Idigarai, Coimbatore, Tamil Nadu since 2003.',
  keywords: [
    'Indrola Steel',
    'Indrola TMT',
    'Indrola 550D',
    'TMT bars in Coimbatore',
    'TMT steel manufacturer Tamil Nadu',
    'Fe550D TMT bars',
    'Fe500D TMT bars',
    'IS 1786 TMT bars',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['ta_IN'],
    siteName: 'Indrola Steel',
    title: 'Indrola Steel | TMT Reinforcement Bars — Coimbatore, Tamil Nadu',
    description:
      'Precision-manufactured Fe500, Fe500D, Fe550 & Fe550D TMT bars from Idigarai, Coimbatore since 2003.',
    images: [{ url: '/images/hero-tmt-steel.jpg', width: 1200, height: 675, alt: 'Indrola TMT steel reinforcement bars' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indrola Steel | TMT Reinforcement Bars — Coimbatore',
    description: 'IS 1786:2008 TMT reinforcement bars manufactured in Coimbatore since 2003.',
    images: ['/images/hero-tmt-steel.jpg'],
  },
  alternates: {
    canonical: '/',
    languages: {
      'en-IN': '/',
      'ta-IN': '/ta',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.legalName,
    alternateName: COMPANY.brandFullName,
    url: siteUrl,
    logo: `${siteUrl}/brand/indrola-logo.png`,
    foundingDate: COMPANY.incorporationDate,
    identifier: {
      '@type': 'PropertyValue',
      name: 'CIN',
      value: COMPANY.cin,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.addressLine1,
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.state,
      postalCode: '641022',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-99524-21031',
      email: COMPANY.email,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['en', 'ta'],
    },
  };

  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${ibmPlexSans.variable} ${notoSansTamil.variable}`}
    >
      <body className="antialiased bg-[#F5F7F5] text-[#141917] selection:bg-[#F8CE03] selection:text-[#141917]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
