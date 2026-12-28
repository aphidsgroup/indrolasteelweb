export interface Article {
  slug: string;
  titleEn: string;
  titleTa: string;
  category: 'Grades' | 'Calculations' | 'Standards' | 'Quality' | 'Site Practice' | 'Buying Guide';
  readTimeMinutes: number;
  publishedDate: string;
  summaryEn: string;
  summaryTa: string;
  image: string;
  sections: {
    headingEn: string;
    headingTa: string;
    bodyEn: string[];
    bodyTa: string[];
  }[];
  takeawayEn: string;
  takeawayTa: string;
}

export const ARTICLES: Article[] = [
  {
    slug: 'fe500-vs-fe500d-vs-fe550-vs-fe550d',
    titleEn: 'Fe500 vs Fe500D vs Fe550 vs Fe550D: Choosing the Right Grade',
    titleTa: 'Fe500 vs Fe500D vs Fe550 vs Fe550D: சரியான தரத்தைத் தேர்வு செய்வது எப்படி?',
    category: 'Grades',
    readTimeMinutes: 6,
    publishedDate: '2026-11-12',
    summaryEn:
      'Understand yield stress, tensile strength, elongation, and sulphur-phosphorus limits under IS 1786:2008 so you can read structural drawings with confidence.',
    summaryTa:
      'IS 1786:2008 விதிகளின்படி ஈல்டு வலிமை, டென்சைல் வலிமை, நீட்சித்திறன் மற்றும் சல்பர்-பாஸ்பரஸ் வரம்புகளை எளிமையாகப் புரிந்து கொள்ளுங்கள்.',
    image: '/images/tmt-macro-ribs.jpg',
    sections: [
      {
        headingEn: 'What do the numbers and the letter "D" mean?',
        headingTa: 'எண்களும் "D" என்ற எழுத்தும் எதைக் குறிக்கின்றன?',
        bodyEn: [
          'In IS 1786:2008, "Fe" stands for iron (steel) and the number (500 or 550) indicates the minimum yield stress or 0.2% proof stress in N/mm² (MPa).',
          'The suffix "D" denotes enhanced ductility. Compared with standard Fe500 or Fe550, "D" grades enforce tighter maximum limits on carbon (0.25% max vs 0.30%), sulphur (0.040% max vs 0.055%), and phosphorus (0.040% max), while requiring higher minimum percentage elongation.',
        ],
        bodyTa: [
          'IS 1786:2008 தரநிலையில் "Fe" என்பது இரும்பை (எஃகு) குறிக்கிறது; 500 அல்லது 550 என்பது குறைந்தபட்ச ஈல்டு வலிமையை (N/mm²) குறிக்கிறது.',
          '"D" என்பது அதிக நெகிழ்வுத்தன்மையைக் (Ductility) குறிக்கிறது. சாதாரண தரங்களை விட D தரங்களில் கார்பன், சல்பர் மற்றும் பாஸ்பரஸ் அளவுகள் குறைக்கப்பட்டு அதிக நீட்சித்திறன் உறுதி செய்யப்படுகிறது.',
        ],
      },
      {
        headingEn: 'Key mechanical differences under IS 1786:2008',
        headingTa: 'முக்கிய இயந்திரவியல் வேறுபாடுகள்',
        bodyEn: [
          'Fe500D delivers the highest minimum elongation (16.0%) and a 1.10 minimum TS/YS ratio, making it widely favoured in independent homes and ductile frames.',
          'Fe550D raises minimum yield stress to 550 N/mm² and ultimate tensile strength to 600 N/mm² with 14.5% minimum elongation, allowing structural designers to meet higher load demands efficiently.',
        ],
        bodyTa: [
          'Fe500D தரம் அதிகபட்சமாக 16.0% குறைந்தபட்ச நீட்சித்திறனைக் கொண்டுள்ளது. தனி வீடுகள் மற்றும் வில்லாக்களுக்கு இது பரவலாகப் பரிந்துரைக்கப்படுகிறது.',
          'Fe550D தரம் 550 N/mm² வலிமையையும் 14.5% நீட்சித்திறனையும் இணைத்து வணிக மற்றும் பல மாடி கட்டமைப்புகளில் அதிகம் பயன்படுத்தப்படுகிறது.',
        ],
      },
      {
        headingEn: 'Which grade should you buy?',
        headingTa: 'எந்தத் தரத்தை வாங்க வேண்டும்?',
        bodyEn: [
          'No single grade is universally right for every structure. The structural engineer determines the grade based on soil bearing capacity, seismic zone, number of storeys, and steel congestion at joints. Always follow the Bar Bending Schedule (BBS) and approved drawings.',
        ],
        bodyTa: [
          'ஒரே ஒரு தரம் எல்லா கட்டிடங்களுக்கும் பொருந்தாது. மண் தன்மை, நிலநடுக்க மண்டலம் மற்றும் மாடிகளின் எண்ணிக்கையைப் பொறுத்து உங்கள் கட்டமைப்புப் பொறியாளர் குறிப்பிடும் தரத்தையே பயன்படுத்த வேண்டும்.',
        ],
      },
    ],
    takeawayEn: 'Verify the exact grade stamped on your structural drawing before requesting a quotation.',
    takeawayTa: 'விலைப் பட்டியல் கேட்கும் முன்பே கட்டமைப்பு வரைபடத்தில் உள்ள கம்பி தரத்தைச் சரிபார்க்கவும்.',
  },
  {
    slug: 'tmt-bar-weight-chart-6mm-to-25mm',
    titleEn: 'TMT Bar Weight Chart (6mm to 25mm) & Tolerance Limits',
    titleTa: 'TMT கம்பி எடை அட்டவணை (6mm முதல் 25mm வரை)',
    category: 'Calculations',
    readTimeMinutes: 5,
    publishedDate: '2026-11-18',
    summaryEn:
      'Complete per-metre and 12-metre bundle reference chart for 6 mm, 8 mm, 10 mm, 12 mm, 16 mm, 20 mm, and 25 mm TMT reinforcement bars.',
    summaryTa:
      '6 மி.மீ முதல் 25 மி.மீ வரையிலான TMT கம்பிகளின் ஒரு மீட்டர் மற்றும் 12 மீட்டர் முழுக் கம்பி எடை விவரங்கள்.',
    image: '/images/steel-bundles-yard.jpg',
    sections: [
      {
        headingEn: 'Standard formula vs IS 1786 nominal weight',
        headingTa: 'கணக்கீட்டுச் சூத்திரம் vs IS 1786 நிலையான எடை',
        bodyEn: [
          'Engineers often estimate steel bar weight per metre using the quick formula D² / 162, where D is the nominal bar diameter in millimetres.',
          'For example, a 12 mm bar calculates to (12 × 12) / 162 = 0.889 kg/m, very close to the IS 1786 nominal value of 0.888 kg/m (10.656 kg for a standard 12 m bar). For 25 mm bars, D² / 162 yields 3.858 kg/m whereas the published nominal mass is 3.850 kg/m.',
        ],
        bodyTa: [
          'ஒரு மீட்டர் கம்பியின் எடையைக் கணக்கிட D² / 162 என்ற சூத்திரத்தைப் பயன்படுத்தலாம் (D என்பது மி.மீட்டரில் விட்டம்).',
          'உதாரணமாக 12 மி.மீ கம்பிக்கு (12×12)/162 = 0.889 கிலோ/மீ கிடைக்கும்; IS 1786 நிலையான எடை 0.888 கிலோ/மீ (12 மீட்டர் கம்பி = 10.656 கிலோ).',
        ],
      },
      {
        headingEn: 'Why rolling tolerances matter on site',
        headingTa: 'தளத்தில் எடை வரம்பு (Tolerance) ஏன் முக்கியம்?',
        bodyEn: [
          'Because steel bars are hot-rolled at high speeds, IS 1786 permits slight negative and positive mass tolerances per metre — wider for smaller diameters (6–10 mm) and tighter for heavier structural bars (12–25 mm). Always weigh random 1-metre samples rather than relying solely on visual bundle count.',
        ],
        bodyTa: [
          'சூடான நிலையில் உருட்டப்படுவதால், IS 1786 விதிகள் சிறிய அளவிலான எடை மாற்றங்களை அனுமதிக்கின்றன. கம்பிகளைப் பெறும்போது சில 1 மீட்டர் மாதிரிகளை எடைபோட்டுச் சரிபார்ப்பது நல்லது.',
        ],
      },
    ],
    takeawayEn: 'Use our interactive Steel Weight Calculator to compute multi-diameter project estimates and export a quote summary.',
    takeawayTa: 'பல அளவுகளை ஒரே நேரத்தில் கணக்கிட எங்கள் ஆன்லைன் எடை கணக்கீட்டாளரைப் பயன்படுத்தவும்.',
  },
  {
    slug: 'understanding-is-1786',
    titleEn: 'Understanding IS 1786:2008 for Concrete Reinforcement',
    titleTa: 'IS 1786:2008 தரநிலை என்றால் என்ன?',
    category: 'Standards',
    readTimeMinutes: 5,
    publishedDate: '2026-11-24',
    summaryEn:
      'What India’s core reinforcement steel standard actually governs: chemical composition, mechanical tests, nominal mass, rib geometry, and bend performance.',
    summaryTa:
      'கட்டுமானக் கம்பிகளுக்கான இந்தியத் தரநிலை IS 1786:2008 குறிப்பிடும் வேதியியல், இயந்திரவியல் மற்றும் வளைவுச் சோதனை விதிகள்.',
    image: '/images/testing-lab.jpg',
    sections: [
      {
        headingEn: 'Four pillars covered by IS 1786:2008',
        headingTa: 'IS 1786:2008 உள்ளடக்கும் நான்கு முக்கிய அம்சங்கள்',
        bodyEn: [
          'First, chemical composition caps elements such as Carbon, Sulphur, Phosphorus, and their combined total (S+P) to protect weldability and ductility.',
          'Second, mechanical properties establish minimum 0.2% proof/yield stress, ultimate tensile strength, minimum elongation, and minimum TS/YS ratio.',
          'Third, bend and re-bend tests verify that bars withstand cold bending around specified mandrel diameters without cracking.',
          'Fourth, effective cross-sectional area, nominal mass per metre, and transverse rib geometry govern bonding with surrounding concrete.',
        ],
        bodyTa: [
          '1) கார்பன், சல்பர், பாஸ்பரஸ் ஆகியவற்றின் அதிகபட்ச வரம்புகள். 2) குறைந்தபட்ச ஈல்டு, டென்சைல் வலிமை மற்றும் நீட்சித்திறன். 3) குளிர்ந்த நிலையில் வளைத்துச் சோதிக்கும் பெண்ட் மற்றும் ரீ-பெண்ட் பரிசோதனை. 4) எடை வரம்பு மற்றும் கான்கிரீட் பிடிப்புக்கான ரிப் வடிவமைப்பு.',
        ],
      },
    ],
    takeawayEn: 'Always ask for test certificates aligned with IS 1786:2008 and verify the BIS licence number independently.',
    takeawayTa: 'IS 1786:2008 சோதனைச் சான்றிதழைக் கேட்டு BIS உரிம எண்ணை நேரடியாகச் சரிபார்க்கவும்.',
  },
  {
    slug: 'how-tmt-bars-are-manufactured',
    titleEn: 'How TMT Steel Bars Are Manufactured: Quenching to Cooling Bed',
    titleTa: 'TMT எஃகுக் கம்பிகள் எவ்வாறு தயாரிக்கப்படுகின்றன?',
    category: 'Standards',
    readTimeMinutes: 4,
    publishedDate: '2026-12-01',
    summaryEn:
      'A plain-language technical walkthrough of rolling, rapid water quenching, self-tempering, and atmospheric cooling on the cooling bed.',
    summaryTa:
      'ரோலிங், குவென்சிங், செல்ஃப்-டெம்பரிங் மற்றும் கூலிங் பெட் ஆகிய நிலைகளின் எளிய தொழில்நுட்ப விளக்கம்.',
    image: '/images/rolling-mill.jpg',
    sections: [
      {
        headingEn: '1. Heating & Rolling to Ribbed Profile',
        headingTa: '1. சூடேற்றுதல் மற்றும் உருட்டுதல்',
        bodyEn: [
          'Conforming steel billets are heated uniformly and passed through progressive rolling stands to achieve the required diameter (6 mm to 25 mm). Finishing rolls fitted with CNC-cut grooves form the transverse ribs.',
        ],
        bodyTa: [
          'எஃகு பில்லெட்டுகள் சீராகச் சூடேற்றப்பட்டு பல ரோலிங் ஸ்டாண்டுகள் வழியாக 6 முதல் 25 மி.மீ வரை வடிவமைக்கப்படுகின்றன. CNC இயந்திரத்தில் வெட்டப்பட்ட பள்ளங்கள் கம்பியின் மீது வரி வடிவங்களை உருவாக்குகின்றன.',
        ],
      },
      {
        headingEn: '2. Controlled Water Quenching',
        headingTa: '2. கட்டுப்படுத்தப்பட்ட நீர் குளிரூட்டல் (Quenching)',
        bodyEn: [
          'As the hot bar exits the finishing mill, it passes through a calibrated quenching box. High-pressure water rapidly cools only the outer skin, forming a hard martensitic rim while the inner core stays hot and austenitic.',
        ],
        bodyTa: [
          'ரோலிங் ஆலையிலிருந்து வெளியேறும் சூடான கம்பி நீர் பீய்ச்சும் குவென்சிங் பெட்டி வழியாகச் செல்லும்போது, வெளிப்புறம் மட்டும் கடினமான மார்டென்சைட் அடுக்காக மாறுகிறது.',
        ],
      },
      {
        headingEn: '3. Self-Tempering & Atmospheric Cooling',
        headingTa: '3. செல்ஃப்-டெம்பரிங் மற்றும் காற்று குளிரூட்டல்',
        bodyEn: [
          'In open air, heat flowing outward from the hot core tempers the brittle martensitic rim into tough tempered martensite. On the cooling bed, the core slowly transforms into a ductile ferrite-pearlite structure — producing the dual microstructure typical of genuine TMT bars.',
        ],
        bodyTa: [
          'உட்புற வெப்பம் வெளிப்புறத்தை மென்மையாக்கி டெம்பர்ட் மார்டென்சைட்டாக மாற்றுகிறது. கூலிங் பெட்டில் உட்புறம் நெகிழ்வான ஃபெரைட்-பியர்லைட் கட்டமைப்பாக மாறுகிறது.',
        ],
      },
    ],
    takeawayEn: 'The balance between a tempered martensite rim and ferrite-pearlite core gives TMT steel both strength and bendability.',
    takeawayTa: 'கடினமான வெளிப்புறமும் நெகிழ்வான உட்புறமும் இணைவதே TMT கம்பிகளின் தனிச்சிறப்பு.',
  },
  {
    slug: 'how-to-verify-isi-marking',
    titleEn: 'How to Verify ISI Marking & BIS Licence Numbers on TMT Bars',
    titleTa: 'TMT கம்பிகளில் ISI முத்திரை மற்றும் BIS எண்ணைச் சரிபார்ப்பது எப்படி?',
    category: 'Buying Guide',
    readTimeMinutes: 4,
    publishedDate: '2026-12-06',
    summaryEn:
      'Step-by-step instructions to confirm a manufacturer’s CM/L number, valid product scope, and grade directly through the official BIS Care portal.',
    summaryTa:
      'அதிகாரப்பூர்வ BIS Care செயலி மூலம் CM/L உரிம எண் மற்றும் தயாரிப்புத் தரத்தைச் சரிபார்க்கும் எளிய வழிமுறைகள்.',
    image: '/images/quenching-glow.jpg',
    sections: [
      {
        headingEn: 'Use the official BIS Care verification tool',
        headingTa: 'அதிகாரப்பூர்வ BIS Care செயலியைப் பயன்படுத்துங்கள்',
        bodyEn: [
          'Download the official BIS Care app or visit bis.gov.in and enter the CM/L licence number printed on the bar tag or Mill Test Certificate (for example, Indrola’s published reference CM/L - 0006545274).',
          'Confirm four items: (1) licence status is Active/Operative, (2) legal manufacturer name and factory address match the brand, (3) IS 1786:2008 is listed, and (4) the exact grade and diameter you are buying fall inside the approved scope.',
        ],
        bodyTa: [
          'BIS Care செயலி அல்லது bis.gov.in இணையதளத்தில் CM/L எண்ணை உள்ளிடவும். உரிமம் நடைமுறையில் உள்ளதா, தொழிற்சாலை முகவரி பொருந்துகிறதா, IS 1786:2008 மற்றும் நீங்கள் வாங்கும் கம்பி அளவு உள்ளடக்கப்பட்டுள்ளதா என்பதைச் சரிபார்க்கவும்.',
        ],
      },
    ],
    takeawayEn: 'Independent BIS verification takes less than 60 seconds and protects your entire structural budget.',
    takeawayTa: '60 விநாடிகளுக்குள் BIS சரிபார்ப்பு செய்வது உங்கள் கட்டுமான முதலீட்டைப் பாதுகாக்கும்.',
  },
  {
    slug: 'understanding-mill-test-certificates',
    titleEn: 'Understanding Steel Mill Test Certificates (MTC)',
    titleTa: 'மில் டெஸ்ட் சான்றிதழை (MTC) படிப்பது எப்படி?',
    category: 'Quality',
    readTimeMinutes: 4,
    publishedDate: '2026-12-10',
    summaryEn:
      'Learn what fields appear on a genuine batch MTC — heat number, chemical analysis, yield stress, tensile strength, elongation, and bend test status.',
    summaryTa:
      'ஹீட் எண், வேதியியல் பகுப்பாய்வு, வலிமை மற்றும் வளைவுச் சோதனை முடிவுகளை MTC சான்றிதழில் சரிபார்க்கும் முறை.',
    image: '/images/testing-lab.jpg',
    sections: [
      {
        headingEn: 'What to check on every delivery MTC',
        headingTa: 'ஒவ்வொரு சான்றிதழிலும் சரிபார்க்க வேண்டியவை',
        bodyEn: [
          'Match the heat/batch number on the MTC to the yellow tag attached to the physical steel bundle delivered at your site.',
          'Review Carbon, Sulphur, Phosphorus, S+P total, Yield Stress (N/mm²), Ultimate Tensile Strength (N/mm²), TS/YS ratio, Percentage Elongation, and Bend/Re-bend test results against IS 1786:2008 minimums.',
        ],
        bodyTa: [
          'சான்றிதழில் உள்ள பேட்ச்/ஹீட் எண்ணை தளத்திற்கு வந்த கம்பி கட்டின் டேக்குடன் ஒப்பிடவும். வேதியியல் மற்றும் இயந்திரவியல் மதிப்புகள் IS 1786:2008 வரம்புகளுக்குள் உள்ளதா என்பதை உறுதிசெய்யவும்.',
        ],
      },
    ],
    takeawayEn: 'File a copy of every delivery MTC in your structural project handover folder.',
    takeawayTa: 'கட்டுமானக் கோப்பில் அனைத்து MTC சான்றிதழ்களையும் பாதுகாப்பாக வைக்கவும்.',
  },
  {
    slug: 'factors-affecting-tmt-prices-tamil-nadu',
    titleEn: 'Factors Affecting TMT Steel Prices in Coimbatore & Tamil Nadu',
    titleTa: 'கோவை மற்றும் தமிழ்நாட்டில் TMT கம்பி விலையை நிர்ணயிக்கும் காரணிகள்',
    category: 'Buying Guide',
    readTimeMinutes: 4,
    publishedDate: '2026-12-15',
    summaryEn:
      'Why TMT bar prices move daily across Tamil Nadu — raw material billets, power tariffs, freight, bar grade, diameter mix, and order volume.',
    summaryTa:
      'மூலப்பொருள் விலை, மின் கட்டணம், போக்குவரத்து மற்றும் ஆர்டர் அளவு ஆகியவை TMT கம்பி விலையில் எவ்வாறு தாக்கம் செலுத்துகின்றன.',
    image: '/images/construction-commercial.jpg',
    sections: [
      {
        headingEn: 'Why verified quotes beat stale online price lists',
        headingTa: 'பழைய இணைய விலைகளை விட நேரடி விலைப் பட்டியல் ஏன் சிறந்தது?',
        bodyEn: [
          'Steel prices fluctuate with iron ore, sponge iron, scrap, billet supply, regional power tariffs, freight distance from Coimbatore, and GST billing. Static rates copied across aggregator blogs are often outdated by weeks.',
          'Requesting a direct quote with your exact diameter mix, grade, tonnage, and delivery PIN code ensures transparent ex-plant or delivered pricing.',
        ],
        bodyTa: [
          'இரும்புத் தாது, பில்லெட் விலை, மின் கட்டணம் மற்றும் போக்குவரத்துத் தூரத்தைப் பொறுத்து எஃகு விலை மாறுபடுகிறது. எனவே துல்லியமான கம்பி அளவு மற்றும் இடத்தைக் குறிப்பிட்டு நேரடி விலைப் பட்டியல் பெறுவது சிறந்தது.',
        ],
      },
    ],
    takeawayEn: 'Use "Get Today’s Price" for a current quotation tailored to your site location and tonnage.',
    takeawayTa: 'உங்கள் தளத்திற்கு ஏற்ப இன்றைய விலையை அறிய நேரடி மேற்கோள் கேட்கவும்.',
  },
  {
    slug: 'how-to-store-tmt-bars-on-site',
    titleEn: 'How to Store TMT Bars Properly at Construction Sites',
    titleTa: 'கட்டுமானத் தளத்தில் TMT கம்பிகளைப் பாதுகாப்பாகச் சேமிப்பது எப்படி?',
    category: 'Site Practice',
    readTimeMinutes: 3,
    publishedDate: '2026-12-20',
    summaryEn:
      'Practical site-storage rules to prevent moisture pitting, mud contamination, and unnecessary bending before pouring concrete.',
    summaryTa:
      'துரு, மண் மற்றும் வளைவு சேதங்களைத் தவிர்க்க தளத்தில் TMT கம்பிகளை அடுக்கி வைக்கும் சரியான முறைகள்.',
    image: '/images/construction-infrastructure.jpg',
    sections: [
      {
        headingEn: 'Practical storage checklist',
        headingTa: 'தளச் சேமிப்புச் சரிபார்ப்புப் பட்டியல்',
        bodyEn: [
          'Stack bars at least 150–300 mm above ground level on wooden sleepers or concrete blocks to keep them clear of soil moisture and rainwater runoff.',
          'Sort bundles clearly by diameter and grade (e.g., separate Fe500D from Fe550D) and cover with waterproof tarpaulins during monsoon months in Tamil Nadu while allowing air circulation.',
          'Before concreting, remove any loose flaky rust, oil, grease, or cement slurry with a wire brush to preserve proper bond with concrete.',
        ],
        bodyTa: [
          'கம்பிகளை தரையிலிருந்து 150–300 மி.மீ உயரத்தில் மரக்கட்டைகள் அல்லது கான்கிரீட் பிளாக்குகள் மீது அடுக்கவும். அளவு மற்றும் தர வாரியாகப் பிரித்து வைத்து, மழைக்காலத்தில் தார்ப்பாய் கொண்டு மூடவும்.',
        ],
      },
    ],
    takeawayEn: 'Good storage preserves rib geometry and eliminates rework before slab pouring.',
    takeawayTa: 'சரியான சேமிப்பு கம்பிகளின் பிடிப்புத் திறனைப் பாதுகாக்கும்.',
  },
  {
    slug: 'what-builders-check-before-receiving-steel',
    titleEn: 'Site Receiving Checklist: What Builders Check Before Unloading Steel',
    titleTa: 'கம்பிகளை இறக்கும் முன்பு சரிபார்க்க வேண்டியவை',
    category: 'Site Practice',
    readTimeMinutes: 4,
    publishedDate: '2026-12-22',
    summaryEn:
      'A concise 6-point inspection checklist for engineers, contractors, and homeowners receiving TMT bundles at the gate.',
    summaryTa:
      'TMT கம்பி கட்டுகளை தளத்தில் பெறும்போது பொறியாளர்கள் மற்றும் வீட்டு உரிமையாளர்கள் சரிபார்க்க வேண்டிய 6 முக்கிய அம்சங்கள்.',
    image: '/images/construction-residential.jpg',
    sections: [
      {
        headingEn: '6 checks before signing the delivery challan',
        headingTa: 'டெலிவரி சலானில் கையொப்பமிடும் முன்பு 6 சோதனைகள்',
        bodyEn: [
          '1. Verify bundle tags show the requested brand, grade, diameter, and batch number. 2. Check weighbridge slip against nominal bundle weight tolerance. 3. Inspect visual rib uniformity and straightness. 4. Look for severe flaking, oil contamination, or mechanical notches. 5. Collect the accompanying MTC copy. 6. Confirm bar count matches the invoice.',
        ],
        bodyTa: [
          '1. பிராண்ட், தரம் மற்றும் அளவு டேக்கைச் சரிபார்க்கவும். 2. எடைச் சீட்டை ஒப்பிடவும். 3. வரி வடிவம் நேராக உள்ளதா எனப் பார்க்கவும். 4. எண்ணெய் அல்லது துருப் படிவுகளைக் கவனிக்கவும். 5. MTC சான்றிதழைப் பெறவும். 6. கம்பி எண்ணிக்கையைச் சரிபார்க்கவும்.',
        ],
      },
    ],
    takeawayEn: 'Ten minutes of gate inspection avoids costly structural disputes later.',
    takeawayTa: 'பத்து நிமிடச் சோதனை எதிர்காலச் சிக்கல்களைத் தவிர்க்கும்.',
  },
  {
    slug: 'how-to-calculate-tmt-bar-weight',
    titleEn: 'How to Calculate TMT Bar Weight Using D²/162 (With Examples)',
    titleTa: 'D²/162 சூத்திரம் மூலம் TMT கம்பி எடையைக் கணக்கிடுவது எப்படி?',
    category: 'Calculations',
    readTimeMinutes: 3,
    publishedDate: '2026-12-24',
    summaryEn:
      'Worked examples for 8 mm, 10 mm, 12 mm, 16 mm, and 20 mm bars for quick site estimating.',
    summaryTa:
      '8, 10, 12, 16 மற்றும் 20 மி.மீ கம்பிகளுக்கான எளிய கணக்கீட்டு எடுத்துக்காட்டுகள்.',
    image: '/images/tmt-macro-ribs.jpg',
    sections: [
      {
        headingEn: 'Quick derivation & worked examples',
        headingTa: 'எடுத்துக்காட்டுக் கணக்கீடுகள்',
        bodyEn: [
          'The constant 162 comes from steel density (~7,850 kg/m³) converted into a circular bar cross-section formula in millimetres.',
          '8 mm (12 m bar): (64 / 162) × 12 ≈ 4.74 kg. 10 mm (12 m bar): (100 / 162) × 12 ≈ 7.41 kg. 12 mm (12 m bar): (144 / 162) × 12 ≈ 10.67 kg. 16 mm (12 m bar): (256 / 162) × 12 ≈ 18.96 kg.',
        ],
        bodyTa: [
          '8 மி.மீ (12 மீ): ~4.74 கிலோ. 10 மி.மீ (12 மீ): ~7.41 கிலோ. 12 மி.மீ (12 மீ): ~10.67 கிலோ. 16 மி.மீ (12 மீ): ~18.96 கிலோ.',
        ],
      },
    ],
    takeawayEn: 'Always cross-check estimated steel quantities with your structural consultant’s Bar Bending Schedule.',
    takeawayTa: 'இறுதி அளவை உங்கள் பொறியாளரின் BBS பட்டியலுடன் உறுதிசெய்யவும்.',
  },
  {
    slug: 'understanding-yield-and-tensile-strength',
    titleEn: 'Yield Strength vs Tensile Strength vs Elongation Explained',
    titleTa: 'ஈல்டு வலிமை, டென்சைல் வலிமை மற்றும் நீட்சித்திறன் விளக்கம்',
    category: 'Standards',
    readTimeMinutes: 4,
    publishedDate: '2026-12-26',
    summaryEn:
      'Why structural safety depends on the balance between strength and ductility rather than a single high strength number.',
    summaryTa:
      'கட்டிடப் பாதுகாப்பிற்கு வலிமையோடு நெகிழ்வுத்தன்மையின் சமநிலை ஏன் அவசியம் என்பதைப் புரிந்து கொள்ளுங்கள்.',
    image: '/images/testing-lab.jpg',
    sections: [
      {
        headingEn: 'Plain-English engineering definitions',
        headingTa: 'எளிய பொறியியல் விளக்கம்',
        bodyEn: [
          'Yield strength (YS) is the stress at which a steel bar begins to deform permanently instead of springing back.',
          'Tensile strength (TS) is the maximum pulling stress the bar can resist before fracture.',
          'Elongation measures how much a bar stretches before breaking — higher elongation provides warning deformation and energy absorption during extreme loads.',
        ],
        bodyTa: [
          'ஈல்டு வலிமை என்பது கம்பி நிரந்தரமாக வளையத் தொடங்கும் அழுத்தம். டென்சைல் வலிமை என்பது உடைவதற்கு முன் தாங்கும் அதிகபட்ச அழுத்தம். நீட்சித்திறன் என்பது உடைவதற்கு முன் கம்பி நீளும் சதவீதம்.',
        ],
      },
    ],
    takeawayEn: 'The TS/YS ratio indicates safety margin above yielding — IS 1786 enforces strict minimums for every grade.',
    takeawayTa: 'TS/YS விகிதம் கம்பியின் கூடுதல் பாதுகாப்பு வரம்பைக் காட்டுகிறது.',
  },
  {
    slug: 'how-to-identify-genuine-indrola-tmt-bars',
    titleEn: 'How to Identify Genuine Indrola TMT Bars at Delivery',
    titleTa: 'அசல் இன்ட்ரோலா TMT கம்பிகளை அடையாளம் காண்பது எப்படி?',
    category: 'Buying Guide',
    readTimeMinutes: 3,
    publishedDate: '2026-12-28',
    summaryEn:
      'Practical steps to verify authentic Indrola supply through official enquiry channels, bundle tags, and BIS reference checks.',
    summaryTa:
      'அதிகாரப்பூர்வ தொடர்புகள், கம்பி கட்டு டேக் மற்றும் BIS சரிபார்ப்பு மூலம் அசல் இன்ட்ரோலா கம்பிகளை உறுதி செய்யும் முறை.',
    image: '/images/hero-tmt-steel.jpg',
    sections: [
      {
        headingEn: 'Verification steps before acceptance',
        headingTa: 'சரிபார்ப்பு வழிமுறைகள்',
        bodyEn: [
          'Confirm purchase through an approved Indrola supply contact or directly via our Coimbatore desk (+91 99524 21031 / indrolasteel@gmail.com).',
          'Check the physical bundle label showing the INDROLA green-and-yellow mark, grade, diameter, and batch details, and cross-check the published BIS licence reference CM/L - 0006545274 on BIS Care.',
          'Request the corresponding batch Mill Test Certificate (MTC) with your GST invoice for traceability.',
        ],
        bodyTa: [
          'எங்கள் கோயம்புத்தூர் அலுவலகம் (+91 99524 21031 / indrolasteel@gmail.com) வழியாக விநியோகத்தை உறுதிசெய்யவும். கம்பி கட்டின் பச்சை-மஞ்சள் டேக், CM/L - 0006545274 எண் மற்றும் GST பில்லுடன் MTC சான்றிதழைப் பெறவும்.',
        ],
      },
    ],
    takeawayEn: 'When in doubt about a batch or seller, call our Idigarai desk directly before unloading.',
    takeawayTa: 'எந்தச் சந்தேகத்திற்கும் கம்பியை இறக்கும் முன்பே எங்கள் இடிகரை அலுவலகத்தைத் தொடர்பு கொள்ளவும்.',
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
