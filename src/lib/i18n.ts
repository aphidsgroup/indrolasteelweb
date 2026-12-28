export type Locale = 'en' | 'ta';

export const NAV_LINKS = [
  { href: '/', en: 'Home', ta: 'முகப்பு' },
  { href: '/about', en: 'About', ta: 'பற்றி' },
  { href: '/products', en: 'Products', ta: 'தயாரிப்பு' },
  { href: '/manufacturing', en: 'Manufacturing', ta: 'உற்பத்தி' },
  { href: '/quality', en: 'Quality', ta: 'தரம்' },
  { href: '/calculator', en: 'Calculator', ta: 'கணக்கீடு' },
  { href: '/knowledge', en: 'Resources', ta: 'தகவல்' },
  { href: '/dealers', en: 'Dealers', ta: 'முகவர்' },
  { href: '/contact', en: 'Contact', ta: 'தொடர்பு' },
] as const;

export const UI_COPY = {
  en: {
    ctaQuote: 'Get a Quote',
    ctaExplore: 'Explore TMT Bars',
    ctaCompare: 'Compare Grades',
    ctaCall: 'Call Plant',
    ctaWhatsApp: 'WhatsApp',
    ctaTodayPrice: "Get Today's Price",
    ctaFindDealer: 'Find a Dealer',
    ctaBecomeDealer: 'Become a Dealer',
    heroEyebrow: 'Coimbatore, Tamil Nadu · Est. 2003',
    heroHeadline: 'Strength begins within.',
    heroSubhead:
      'Thermo-mechanically treated reinforcement bars manufactured in Idigarai, Coimbatore. Built on a rolling-mill heritage since 2003, engineered to IS 1786:2008 parameters across Fe500, Fe500D, Fe550, and Fe550D.',
    credibilityTitle: 'Verified Foundation',
    aboutEyebrow: 'Since 16 April 2003',
    aboutHeadline: 'Two decades of steel rolling from Coimbatore.',
    aboutBody:
      'Incorporated in 2003 as Indrola Steel Rolling Mills India Private Limited, our plant at Idigarai, Coimbatore serves builders, engineers, and homeowners across Tamil Nadu and South India. We combine integrated melting and rolling facilities, CNC rib machining, and in-house mechanical and chemical testing to produce consistent reinforcement steel across 6 mm to 25 mm diameters.',
    aboutLink: 'Read Company Profile',
    productsEyebrow: 'Product Range · IS 1786:2008',
    productsHeadline: 'Four reinforcement grades. Engineered to specification.',
    productsNote:
      'Structural design drawings determine the required reinforcement grade. Consult your licensed structural engineer for load, soil, and seismic zone selection.',
    featuredBadge: 'Featured Grade',
    mfgEyebrow: 'TMT Metallurgy',
    mfgHeadline: 'Hard outer shell. Ductile inner core.',
    mfgSubhead:
      'Controlled thermo-mechanical treatment transforms hot-rolled billets into composite-microstructure steel bars designed to balance strength and bendability.',
    whyEyebrow: 'Engineering Discipline',
    whyHeadline: 'Built for repeatable site performance.',
    qualityEyebrow: 'In-House Testing',
    qualityHeadline: 'Tested before it leaves the yard.',
    appsEyebrow: 'Typical Applications',
    appsHeadline: 'Reinforcement for residential, commercial, and industrial builds.',
    appsDisclaimer:
      'Images illustrate typical reinforcement applications and do not claim supply to any specific pictured third-party project.',
    calcEyebrow: 'Material Estimator',
    calcHeadline: 'Steel weight calculator',
    calcSubhead:
      'Calculate approximate reinforcement bar weights using published IS 1786 nominal weights per metre across 6 mm to 25 mm diameters.',
    dealerEyebrow: 'Distribution Network',
    dealerHeadline: 'Find Indrola TMT near your site.',
    dealerBody:
      'We connect homeowners, contractors, and procurement teams directly with active supply partners across Coimbatore and Tamil Nadu.',
    knowledgeEyebrow: 'Knowledge Centre',
    knowledgeHeadline: 'Technical guides for smarter building.',
    ctaBannerHeadline: 'Planning your next project?',
    ctaBannerBody:
      'Share your required grades, bar diameters, and delivery location for a direct quotation from our Coimbatore desk.',
    footerTagline:
      'Indrola Steel Rolling Mills India Private Limited — Manufacturing IS 1786 TMT reinforcement bars in Idigarai, Coimbatore since 2003.',
    switchLang: 'தமிழ்',
    illustrativeNote: 'Illustrative industrial visual — original plant photography scheduled.',
  },
  ta: {
    ctaQuote: 'விலை அறிய',
    ctaExplore: 'TMT கம்பிகள்',
    ctaCompare: 'தரங்களை ஒப்பிடு',
    ctaCall: 'அழைக்கவும்',
    ctaWhatsApp: 'வாட்ஸ்அப்',
    ctaTodayPrice: 'இன்றைய விலை அறிய',
    ctaFindDealer: 'முகவர் தேடுக',
    ctaBecomeDealer: 'முகவராக இணைய',
    heroEyebrow: 'கோயம்புத்தூர், தமிழ்நாடு · 2003 முதல்',
    heroHeadline: 'உறுதியான வலிமை உள்ளிருந்தே தொடங்குகிறது.',
    heroSubhead:
      'கோயம்புத்தூர் இடிகரையில் 2003 முதல் தயாரிக்கப்படும் IS 1786:2008 தரநிலை TMT கம்பிகள். Fe500, Fe500D, Fe550 மற்றும் Fe550D தரங்களில் 6 மி.மீ முதல் 25 மி.மீ வரை.',
    credibilityTitle: 'சரிபார்க்கப்பட்ட அடித்தளம்',
    aboutEyebrow: '16 ஏப்ரல் 2003 முதல்',
    aboutHeadline: 'கோயம்புத்தூரில் இரண்டு தசாப்தங்களுக்கு மேலான எஃகு உற்பத்தி.',
    aboutBody:
      'இன்ட்ரோலா ஸ்டீல் ரோலிங் மில்ஸ் இந்தியா பிரைவேட் லிமிடெட் 2003-ஆம் ஆண்டு கோயம்புத்தூர் இடிகரையில் தொடங்கப்பட்டது. உருக்கும் மற்றும் உருட்டும் பிரிவுகள், CNC ரிப் வடிவமைப்பு மற்றும் உள் ஆய்வகப் பரிசோதனை வசதிகளுடன் தமிழ்நாடு மற்றும் தென்னிந்தியா முழுவதும் நம்பகமான TMT கம்பிகளை வழங்குகிறது.',
    aboutLink: 'நிறுவன விவரம்',
    productsEyebrow: 'தயாரிப்பு வகைகள் · IS 1786:2008',
    productsHeadline: 'நான்கு TMT தரங்கள். துல்லியமான விவரக்குறிப்பு.',
    productsNote:
      'உங்கள் கட்டிடத்திற்குத் தேவையான சரியான கம்பி தரத்தை கட்டமைப்புப் பொறியாளர் (Structural Engineer) வழங்கும் வரைபடத்தின்படி தேர்வு செய்யவும்.',
    featuredBadge: 'முக்கிய தரம்',
    mfgEyebrow: 'TMT தொழில்நுட்பம்',
    mfgHeadline: 'கடினமான வெளிப்புறம். நெகிழ்வான உட்புறம்.',
    mfgSubhead:
      'கட்டுப்படுத்தப்பட்ட நீர் குளிரூட்டல், செல்ஃப்-டெம்பரிங் மற்றும் காற்றோட்டக் குளிரூட்டல் மூலம் வலிமையும் வளைவுத்திறனும் சமநிலையில் உருவாக்கப்படுகின்றன.',
    whyEyebrow: 'பொறியியல் துல்லியம்',
    whyHeadline: 'தளத்தில் நம்பகமான செயல்பாட்டுக்காக உருவாக்கப்பட்டது.',
    qualityEyebrow: 'உள் ஆய்வகப் பரிசோதனை',
    qualityHeadline: 'அனுப்புவதற்கு முன்பே முழுமையான சோதனை.',
    appsEyebrow: 'பயன்பாட்டுத் துறைகள்',
    appsHeadline: 'வீடு, வணிகம் மற்றும் தொழிற்சாலை கட்டுமானங்களுக்கு.',
    appsDisclaimer:
      'படங்கள் பொதுவான கட்டுமானப் பயன்பாடுகளை மட்டுமே காட்டுகின்றன; குறிப்பிட்ட மூன்றாம் தரப்புத் திட்டங்களுக்கு விநியோகம் செய்ததாகக் குறிக்கவில்லை.',
    calcEyebrow: 'எடை கணக்கீட்டாளர்',
    calcHeadline: 'TMT கம்பி எடை கணக்கீட்டாளர்',
    calcSubhead:
      '6 மி.மீ முதல் 25 மி.மீ வரையிலான TMT கம்பிகளின் தோராயமான எடையை IS 1786 நிலையான அளவுகளின்படி கணக்கிடுங்கள்.',
    dealerEyebrow: 'விற்பனை வலையமைப்பு',
    dealerHeadline: 'உங்கள் பகுதிக்கு அருகிலுள்ள இன்ட்ரோலா விநியோகம்.',
    dealerBody:
      'கோயம்புத்தூர் மற்றும் தமிழ்நாடு முழுவதும் உள்ள எமது விநியோகத் தொடர்புகளுடன் வீட்டு உரிமையாளர்கள், ஒப்பந்ததாரர்கள் மற்றும் பொறியாளர்களை நேரடியாக இணைக்கிறோம்.',
    knowledgeEyebrow: 'தகவல் மையம்',
    knowledgeHeadline: 'பாதுகாப்பான கட்டுமானத்திற்கான தொழில்நுட்ப வழிகாட்டிகள்.',
    ctaBannerHeadline: 'அடுத்த கட்டுமானத்தைத் திட்டமிடுகிறீர்களா?',
    ctaBannerBody:
      'உங்களுக்குத் தேவையான தரம், கம்பி அளவுகள் மற்றும் விநியோக இடத்தை அனுப்புங்கள். எங்கள் கோயம்புத்தூர் அலுவலகம் விரைவில் தொடர்பு கொள்ளும்.',
    footerTagline:
      'இன்ட்ரோலா ஸ்டீல் ரோலிங் மில்ஸ் இந்தியா பிரைவேட் லிமிடெட் — 2003 முதல் கோயம்புத்தூர் இடிகரையில் IS 1786 TMT கம்பி உற்பத்தி.',
    switchLang: 'English',
    illustrativeNote: 'விளக்கத் தொழில்நுட்பக் காட்சி — அசல் ஆலைப் புகைப்படங்கள் இணைக்கப்படும்.',
  },
} as const;

export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'ta') {
    return clean === '/' ? '/ta' : `/ta${clean}`;
  }
  return clean;
}
