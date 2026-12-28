export const COMPANY = {
  brandName: 'INDROLA',
  brandFullName: 'INDROLA TMT BARS',
  legalName: 'Indrola Steel Rolling Mills India Private Limited',
  cin: 'U27104TZ2003PTC010554',
  establishedYear: 2003,
  incorporationDate: '2003-04-16',
  incorporationDisplay: '16 April 2003',
  addressLine1: '#28, Maniyakaranpalayam, Idigarai',
  city: 'Coimbatore',
  postalCode: '641 022',
  state: 'Tamil Nadu',
  country: 'India',
  fullAddress: '#28, Maniyakaranpalayam, Idigarai, Coimbatore – 641 022, Tamil Nadu, India',
  email: 'indrolasteel@gmail.com',
  phoneDisplay: '+91 99524 21031',
  phoneHref: 'tel:+919952421031',
  bisLicenceRef: 'CM/L - 0006545274',
  primaryStandard: 'IS 1786:2008',
  feedstockStandardRef: 'IS 2830:2012',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919952421031',
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/indrolatmt/',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/indrolatmt/',
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || '',
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
  },
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Indrola+Steel+Rolling+Mills+Idigarai+Coimbatore+641022',
} as const;

export interface DiameterSpec {
  mm: number;
  nominalWeightKgPerM: number;
  minToleranceKgPerM: number;
  maxToleranceKgPerM: number;
  standardBarWeight12m: number;
  theoreticalD2Over162: number;
  typicalUseEn: string;
  typicalUseTa: string;
}

/**
 * Verified nominal weight & tolerance data published by Indrola on indrolasteel.in
 * alongside IS 1786:2008 reference dimensions.
 */
export const DIAMETER_SPECS: DiameterSpec[] = [
  {
    mm: 6,
    nominalWeightKgPerM: 0.222,
    minToleranceKgPerM: 0.204,
    maxToleranceKgPerM: 0.240,
    standardBarWeight12m: 2.664,
    theoreticalD2Over162: Number(((6 * 6) / 162).toFixed(3)),
    typicalUseEn: 'Distribution bars, light stirrups, slabs & mesh tiework',
    typicalUseTa: 'விநியோகக் கம்பிகள், இலகுவான வளையங்கள் மற்றும் சிலாப் பணிகள்',
  },
  {
    mm: 8,
    nominalWeightKgPerM: 0.395,
    minToleranceKgPerM: 0.363,
    maxToleranceKgPerM: 0.423,
    standardBarWeight12m: 4.740,
    theoreticalD2Over162: Number(((8 * 8) / 162).toFixed(3)),
    typicalUseEn: 'Stirrups, ring ties, roof slabs & light lintels',
    typicalUseTa: 'கட்டு வளையங்கள் (ஸ்டிரப்ஸ்), கூரை சிலாப்கள் மற்றும் லிண்டல்கள்',
  },
  {
    mm: 10,
    nominalWeightKgPerM: 0.617,
    minToleranceKgPerM: 0.568,
    maxToleranceKgPerM: 0.660,
    standardBarWeight12m: 7.404,
    theoreticalD2Over162: Number(((10 * 10) / 162).toFixed(3)),
    typicalUseEn: 'One-way/two-way slabs, staircases & residential beams',
    typicalUseTa: 'தரை மற்றும் கூரை சிலாப்கள், படிக்கட்டுகள், வீட்டுப் பீம்கள்',
  },
  {
    mm: 12,
    nominalWeightKgPerM: 0.888,
    minToleranceKgPerM: 0.836,
    maxToleranceKgPerM: 0.940,
    standardBarWeight12m: 10.656,
    theoreticalD2Over162: Number(((12 * 12) / 162).toFixed(3)),
    typicalUseEn: 'Residential columns, plinth beams, footings & slabs',
    typicalUseTa: 'வீட்டுத் தூண்கள், பிளிந்த் பீம்கள், அடித்தளங்கள்',
  },
  {
    mm: 16,
    nominalWeightKgPerM: 1.580,
    minToleranceKgPerM: 1.485,
    maxToleranceKgPerM: 1.659,
    standardBarWeight12m: 18.960,
    theoreticalD2Over162: Number(((16 * 16) / 162).toFixed(3)),
    typicalUseEn: 'Main structural columns, heavy beams & multi-storey frames',
    typicalUseTa: 'முக்கிய தூண்கள், கனரக பீம்கள் மற்றும் பல மாடி கட்டமைப்புகள்',
  },
  {
    mm: 20,
    nominalWeightKgPerM: 2.470,
    minToleranceKgPerM: 2.371,
    maxToleranceKgPerM: 2.544,
    standardBarWeight12m: 29.640,
    theoreticalD2Over162: Number(((20 * 20) / 162).toFixed(3)),
    typicalUseEn: 'Commercial columns, deep beams, heavy footings & industrial sheds',
    typicalUseTa: 'வணிகக் கட்டிட தூண்கள், ஆழமான பீம்கள், தொழில்துறை அடித்தளங்கள்',
  },
  {
    mm: 25,
    nominalWeightKgPerM: 3.850,
    minToleranceKgPerM: 3.696,
    maxToleranceKgPerM: 3.966,
    standardBarWeight12m: 46.200,
    theoreticalD2Over162: Number(((25 * 25) / 162).toFixed(3)),
    typicalUseEn: 'High-load structural foundations, industrial pedestals & core walls',
    typicalUseTa: 'அதிக சுமை கொண்ட அடித்தளங்கள் மற்றும் பெரிய கட்டமைப்புகள்',
  },
];

export type GradeSlug = 'fe500' | 'fe500d' | 'fe550' | 'fe550d';

export interface ProductGrade {
  slug: GradeSlug;
  code: string;
  name: string;
  featured: boolean;
  standard: string;
  taglineEn: string;
  taglineTa: string;
  summaryEn: string;
  summaryTa: string;
  suitabilityNoteEn: string;
  suitabilityNoteTa: string;
  mechanical: {
    yieldMinBis: number;
    yieldRangeIndrola: string;
    tensileMinBis: number;
    tensileRangeIndrola: string;
    elongationMinBis: number;
    elongationRangeIndrola: string;
    tsYsRatioMinBis: number;
  };
  chemical: {
    carbonMaxBis: number;
    carbonIndrola: number;
    sulphurMaxBis: number;
    sulphurIndrola: number;
    phosphorusMaxBis: number;
    phosphorusIndrola: number;
    spCombinedMaxBis: number;
  };
  diametersMm: number[];
  applicationsEn: string[];
  applicationsTa: string[];
}

export const PRODUCT_GRADES: ProductGrade[] = [
  {
    slug: 'fe550d',
    code: 'Fe 550D',
    name: 'INDROLA Fe550D',
    featured: true,
    standard: 'IS 1786:2008',
    taglineEn: 'Higher yield strength paired with enhanced ductility limits.',
    taglineTa: 'அதிக வலிமையுடன் மேம்பட்ட நெகிழ்வுத்தன்மை வரம்புகள்.',
    summaryEn:
      'Engineered to IS 1786:2008 Fe 550D chemistry and mechanical thresholds, pairing a minimum 550 N/mm² yield stress with tightened sulphur and phosphorus limits (max 0.040% each per BIS; Indrola targets 0.035% S and 0.23% C max). Frequently specified by structural engineers for modern residential, commercial, and high-load RCC frames.',
    summaryTa:
      'IS 1786:2008 Fe 550D தரநிலைகளுக்கு ஏற்ப தயாரிக்கப்படுகிறது. குறைந்தபட்சம் 550 N/mm² வலிமையும், கட்டுப்படுத்தப்பட்ட கார்பன், சல்பர் மற்றும் பாஸ்பரஸ் அளவுகளும் கொண்டதால் நவீன குடியிருப்பு, வணிக மற்றும் அதிக சுமை கட்டமைப்புகளுக்குப் பொறியாளர்கள் பரிந்துரைக்கின்றனர்.',
    suitabilityNoteEn:
      'Always confirm the required reinforcement grade, bar diameters, and detailing with your licensed structural engineer based on soil report, seismic zone, and structural load design.',
    suitabilityNoteTa:
      'மண் பரிசோதனை, நிலநடுக்க மண்டலம் மற்றும் சுமை வடிவமைப்பின் அடிப்படையில் தேவையான கம்பி தரத்தை உங்கள் கட்டமைப்புப் பொறியாளருடன் உறுதிசெய்யவும்.',
    mechanical: {
      yieldMinBis: 550,
      yieldRangeIndrola: '550–590',
      tensileMinBis: 600,
      tensileRangeIndrola: '615–685',
      elongationMinBis: 14.5,
      elongationRangeIndrola: '14.5–22',
      tsYsRatioMinBis: 1.08,
    },
    chemical: {
      carbonMaxBis: 0.25,
      carbonIndrola: 0.23,
      sulphurMaxBis: 0.040,
      sulphurIndrola: 0.035,
      phosphorusMaxBis: 0.040,
      phosphorusIndrola: 0.040,
      spCombinedMaxBis: 0.075,
    },
    diametersMm: [6, 8, 10, 12, 16, 20, 25],
    applicationsEn: [
      'Multi-storey apartments and residential towers',
      'Commercial complexes, offices, and retail structures',
      'Industrial buildings and heavy equipment foundations',
      'Independent houses where engineers specify Fe550D',
    ],
    applicationsTa: [
      'பல மாடி அடுக்குமாடி குடியிருப்புகள்',
      'வணிக வளாகங்கள் மற்றும் அலுவலகக் கட்டிடங்கள்',
      'தொழிற்சாலைக் கட்டிடங்கள் மற்றும் கனரக அடித்தளங்கள்',
      'பொறியாளர்கள் Fe550D பரிந்துரைக்கும் தனி வீடுகள்',
    ],
  },
  {
    slug: 'fe500d',
    code: 'Fe 500D',
    name: 'INDROLA Fe500D',
    featured: false,
    standard: 'IS 1786:2008',
    taglineEn: 'Highest elongation requirement among Indrola standard grades.',
    taglineTa: 'அதிக நீட்சித்திறன் (Elongation) தேவை கொண்ட நம்பகமான தரம்.',
    summaryEn:
      'Fe 500D combines a 500 N/mm² minimum yield stress with a minimum 16.0% elongation under IS 1786:2008 and low residual S+P limits (0.075% max). Its enhanced energy-absorption capacity makes it a widely chosen grade for independent homes, villas, and ductile detailing frames.',
    summaryTa:
      'Fe 500D குறைந்தபட்சம் 500 N/mm² வலிமையுடன் 16.0% நீட்சித்திறன் மற்றும் குறைந்த சல்பர்-பாஸ்பரஸ் வரம்புகளை (அதிகபட்சம் 0.075%) கொண்டுள்ளது. தனி வீடுகள், வில்லாக்கள் மற்றும் நெகிழ்வுத்தன்மை தேவைப்படும் கட்டமைப்புகளில் பரவலாகப் பயன்படுத்தப்படுகிறது.',
    suitabilityNoteEn:
      'Grade selection depends on structural design drawings, seismic detailing requirements (IS 13920), and bar-bending schedules.',
    suitabilityNoteTa:
      'கம்பி தரத் தேர்வு கட்டமைப்பு வரைபடங்கள் மற்றும் IS 13920 நிலநடுக்க வடிவமைப்பு விதிகளைப் பொறுத்தது.',
    mechanical: {
      yieldMinBis: 500,
      yieldRangeIndrola: '500–565',
      tensileMinBis: 565,
      tensileRangeIndrola: '580–650',
      elongationMinBis: 16.0,
      elongationRangeIndrola: '16–22',
      tsYsRatioMinBis: 1.10,
    },
    chemical: {
      carbonMaxBis: 0.25,
      carbonIndrola: 0.23,
      sulphurMaxBis: 0.040,
      sulphurIndrola: 0.035,
      phosphorusMaxBis: 0.040,
      phosphorusIndrola: 0.040,
      spCombinedMaxBis: 0.075,
    },
    diametersMm: [6, 8, 10, 12, 16, 20, 25],
    applicationsEn: [
      'Independent houses and custom residential villas',
      'Low-to-mid-rise apartment framing',
      'Schools, hospitals, and institutional blocks',
      'Structures requiring IS 13920 ductile detailing',
    ],
    applicationsTa: [
      'தனி வீடுகள் மற்றும் குடியிருப்பு வில்லாக்கள்',
      'குறைந்த மற்றும் நடுத்தர உயர அடுக்குமாடி கட்டிடங்கள்',
      'பள்ளிகள், மருத்துவமனைகள் மற்றும் நிறுவனக் கட்டிடங்கள்',
      'IS 13920 நெகிழ்வுத்தன்மை வடிவமைப்பு கொண்ட கட்டமைப்புகள்',
    ],
  },
  {
    slug: 'fe550',
    code: 'Fe 550',
    name: 'INDROLA Fe550',
    featured: false,
    standard: 'IS 1786:2008',
    taglineEn: 'High tensile capacity for general high-load reinforced concrete.',
    taglineTa: 'அதிக சுமை கொண்ட பொதுவான RCC பணிகளுக்கான அதிக வலிமை தரம்.',
    summaryEn:
      'Fe 550 delivers a minimum 550 N/mm² yield strength and 585 N/mm² ultimate tensile strength under IS 1786:2008. Used in projects where design specifications prioritise higher static strength and standard ductility limits.',
    summaryTa:
      'Fe 550 தரம் IS 1786:2008 விதிகளின்படி குறைந்தபட்சம் 550 N/mm² ஈல்டு வலிமையும் 585 N/mm² டென்சைல் வலிமையும் வழங்குகிறது.',
    suitabilityNoteEn:
      'Consult your structural engineer when choosing between Fe550 and Fe550D for zones requiring higher elongation.',
    suitabilityNoteTa:
      'அதிக நீட்சித்திறன் தேவைப்படும் பகுதிகளில் Fe550 அல்லது Fe550D எதைப் பயன்படுத்துவது என்பதை உங்கள் பொறியாளருடன் ஆலோசிக்கவும்.',
    mechanical: {
      yieldMinBis: 550,
      yieldRangeIndrola: '550–590',
      tensileMinBis: 585,
      tensileRangeIndrola: '600–670',
      elongationMinBis: 10.0,
      elongationRangeIndrola: '10–16',
      tsYsRatioMinBis: 1.06,
    },
    chemical: {
      carbonMaxBis: 0.30,
      carbonIndrola: 0.28,
      sulphurMaxBis: 0.055,
      sulphurIndrola: 0.050,
      phosphorusMaxBis: 0.050,
      phosphorusIndrola: 0.050,
      spCombinedMaxBis: 0.095,
    },
    diametersMm: [6, 8, 10, 12, 16, 20, 25],
    applicationsEn: [
      'Commercial floor slabs and load-bearing beams',
      'Industrial warehouse foundations and sheds',
      'Precast concrete elements where specified',
      'General heavy RCC structural work',
    ],
    applicationsTa: [
      'வணிகக் கட்டிடத் தளங்கள் மற்றும் பீம்கள்',
      'தொழிற்சாலை கிடங்கு அடித்தளங்கள்',
      'முன்வடிவமைக்கப்பட்ட கான்கிரீட் பாகங்கள்',
      'கனரக RCC கட்டமைப்புப் பணிகள்',
    ],
  },
  {
    slug: 'fe500',
    code: 'Fe 500',
    name: 'INDROLA Fe500',
    featured: false,
    standard: 'IS 1786:2008',
    taglineEn: 'Balanced, work-ready reinforcement for general RCC construction.',
    taglineTa: 'பொதுவான RCC கட்டுமானப் பணிகளுக்கான சீரான தரம்.',
    summaryEn:
      'Fe 500 is the foundational high-strength deformed bar grade meeting IS 1786:2008 criteria (500 N/mm² min yield stress, 545 N/mm² min tensile strength, 12.0% min elongation). Reliable workability and bend performance for general construction schedules.',
    summaryTa:
      'Fe 500 என்பது பொதுவான கட்டுமானங்களுக்குப் பயன்படுத்தப்படும் IS 1786:2008 அடிப்படை வலிமைத் தரமாகும் (500 N/mm² ஈல்டு வலிமை, 12.0% நீட்சித்திறன்).',
    suitabilityNoteEn:
      'For enhanced seismic ductility requirements, engineers often specify Fe500D or Fe550D instead of standard Fe500.',
    suitabilityNoteTa:
      'அதிக நிலநடுக்கப் பாதுகாப்புத் தேவைப்படும் இடங்களில் பொறியாளர்கள் Fe500D அல்லது Fe550D பரிந்துரைப்பது வழக்கம்.',
    mechanical: {
      yieldMinBis: 500,
      yieldRangeIndrola: '500–545',
      tensileMinBis: 545,
      tensileRangeIndrola: '560–630',
      elongationMinBis: 12.0,
      elongationRangeIndrola: '12–18',
      tsYsRatioMinBis: 1.08,
    },
    chemical: {
      carbonMaxBis: 0.30,
      carbonIndrola: 0.28,
      sulphurMaxBis: 0.055,
      sulphurIndrola: 0.050,
      phosphorusMaxBis: 0.055,
      phosphorusIndrola: 0.055,
      spCombinedMaxBis: 0.105,
    },
    diametersMm: [6, 8, 10, 12, 16, 20, 25],
    applicationsEn: [
      'General residential construction and compound walls',
      'Non-seismic secondary members, lintels & sunshades',
      'Standard slabs and small commercial rooms',
      'Agricultural and utility civil works',
    ],
    applicationsTa: [
      'பொதுக் குடியிருப்பு மற்றும் சுற்றுச்சுவர் பணிகள்',
      'லிண்டல்கள், சன்ஷேடுகள் மற்றும் துணைக் கட்டமைப்புகள்',
      'சாதாரண சிலாப்கள் மற்றும் சிறிய வணிக அறைகள்',
      'வேளாண் மற்றும் பொதுப் பயன்பாட்டு சிவில் பணிகள்',
    ],
  },
];

export function getGradeBySlug(slug: string): ProductGrade | undefined {
  return PRODUCT_GRADES.find((g) => g.slug === slug);
}

export interface GalleryItem {
  id: string;
  src: string;
  altEn: string;
  altTa: string;
  category: 'product' | 'process' | 'quality' | 'applications';
  labelEn: string;
  labelTa: string;
  isIllustrative: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'hero-tmt',
    src: '/images/hero-tmt-steel.jpg',
    altEn: 'Close-up visualization of ribbed TMT steel reinforcement bars',
    altTa: 'ரிப்ட் TMT எஃகுக் கம்பிகளின் நெருக்கமான காட்சி',
    category: 'product',
    labelEn: 'Ribbed TMT Bar Profile (Conceptual Visual)',
    labelTa: 'TMT கம்பி வரி வடிவமைப்பு (கருத்துக் காட்சி)',
    isIllustrative: true,
  },
  {
    id: 'macro-ribs',
    src: '/images/tmt-macro-ribs.jpg',
    altEn: 'Macro detail of transverse diagonal ribs on deformed steel bars',
    altTa: 'TMT கம்பியின் குறுக்கு வரி வடிவங்களின் நுண்ணிய காட்சி',
    category: 'product',
    labelEn: 'Diagonal Transverse Rib Geometry (Conceptual)',
    labelTa: 'குறுக்கு வரி வடிவமைப்பு (கருத்துக் காட்சி)',
    isIllustrative: true,
  },
  {
    id: 'rolling-mill',
    src: '/images/rolling-mill.jpg',
    altEn: 'Illustrative steel hot-rolling mill processing glowing bars',
    altTa: 'சூடான எஃகு உருட்டும் ஆலை (விளக்கக் காட்சி)',
    category: 'process',
    labelEn: 'Hot Rolling Stage (Illustrative Process Visual)',
    labelTa: 'ஹாட் ரோலிங் நிலை (விளக்கக் காட்சி)',
    isIllustrative: true,
  },
  {
    id: 'cooling-bed',
    src: '/images/quenching-glow.jpg',
    altEn: 'Illustrative quenching and cooling bed arrangement in TMT manufacturing',
    altTa: 'குளிரூட்டும் படுக்கை அமைப்பு (விளக்கக் காட்சி)',
    category: 'process',
    labelEn: 'Quenching & Atmospheric Cooling Bed (Illustrative)',
    labelTa: 'நீர் குளிரூட்டல் & கூலிங் பெட் (விளக்கக் காட்சி)',
    isIllustrative: true,
  },
  {
    id: 'testing-lab',
    src: '/images/testing-lab.jpg',
    altEn: 'Illustrative metallurgical Universal Testing Machine laboratory',
    altTa: 'எஃகு தரப் பரிசோதனை ஆய்வகம் (விளக்கக் காட்சி)',
    category: 'quality',
    labelEn: 'Tensile Strength Testing Lab (Illustrative)',
    labelTa: 'வலிமைப் பரிசோதனை ஆய்வகம் (விளக்கக் காட்சி)',
    isIllustrative: true,
  },
  {
    id: 'steel-yard',
    src: '/images/steel-bundles-yard.jpg',
    altEn: 'Illustrative finished TMT reinforcement bar bundles in dispatch yard',
    altTa: 'முடிக்கப்பட்ட TMT கம்பி கட்டுகள் (விளக்கக் காட்சி)',
    category: 'product',
    labelEn: '12 m Bundled Dispatch Yard (Illustrative)',
    labelTa: '12 மீ கம்பி கட்டுகள் கிடங்கு (விளக்கக் காட்சி)',
    isIllustrative: true,
  },
  {
    id: 'res-app',
    src: '/images/construction-residential.jpg',
    altEn: 'Indian residential house construction with steel rebar column cages',
    altTa: 'இந்திய வீட்டுக் கட்டுமானத்தில் TMT கம்பி தூண்கள்',
    category: 'applications',
    labelEn: 'Residential House Framing (Application Context)',
    labelTa: 'குடியிருப்பு வீட்டுக் கட்டுமானம்',
    isIllustrative: true,
  },
  {
    id: 'comm-app',
    src: '/images/construction-commercial.jpg',
    altEn: 'Reinforced concrete shear wall rebar grid in commercial building',
    altTa: 'வணிகக் கட்டிடக் கட்டுமானத்தில் கம்பி கட்டமைப்பு',
    category: 'applications',
    labelEn: 'Commercial RCC Core (Application Context)',
    labelTa: 'வணிகக் கட்டிடக் கட்டமைப்பு',
    isIllustrative: true,
  },
  {
    id: 'infra-app',
    src: '/images/construction-infrastructure.jpg',
    altEn: 'Heavy circular rebar cages for infrastructure foundations',
    altTa: 'கட்டமைப்பு அடித்தளத்திற்கான வட்டக் கம்பி கூண்டுகள்',
    category: 'applications',
    labelEn: 'Industrial & Infrastructure Foundations (Context)',
    labelTa: 'தொழில்துறை & அடித்தளப் பணிகள்',
    isIllustrative: true,
  },
];
