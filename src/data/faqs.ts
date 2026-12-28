export interface FaqItem {
  qEn: string;
  qTa: string;
  aEn: string;
  aTa: string;
  category: 'Products' | 'Quality' | 'Pricing & Supply' | 'Technical';
}

export const FAQS: FaqItem[] = [
  {
    category: 'Products',
    qEn: 'Which TMT bar grades does Indrola Steel manufacture?',
    qTa: 'இன்ட்ரோலா ஸ்டீல் எந்தெந்த TMT கம்பி தரங்களைத் தயாரிக்கிறது?',
    aEn: 'Indrola publishes four grades aligned to IS 1786:2008: Fe500, Fe500D, Fe550, and Fe550D. Fe550D is highlighted in recent brand communications.',
    aTa: 'IS 1786:2008 தரநிலைகளின்படி Fe500, Fe500D, Fe550 மற்றும் Fe550D ஆகிய நான்கு தரங்களை இன்ட்ரோலா வழங்குகிறது.',
  },
  {
    category: 'Products',
    qEn: 'What bar diameters are available?',
    qTa: 'எந்தெந்த விட்டங்களில் (Diameters) கம்பிகள் கிடைக்கின்றன?',
    aEn: 'Published diameters cover 6 mm, 8 mm, 10 mm, 12 mm, 16 mm, 20 mm, and 25 mm. Confirm current stock availability for your required mix with our sales desk.',
    aTa: '6 மி.மீ, 8 மி.மீ, 10 மி.மீ, 12 மி.மீ, 16 மி.மீ, 20 மி.மீ மற்றும் 25 மி.மீ அளவுகளில் கிடைக்கின்றன.',
  },
  {
    category: 'Products',
    qEn: 'Should I choose Fe500D or Fe550D for my independent house?',
    qTa: 'தனி வீடு கட்ட Fe500D அல்லது Fe550D எதைத் தேர்வு செய்ய வேண்டும்?',
    aEn: 'Both are ductile "D" grades under IS 1786:2008. Fe500D specifies a higher minimum elongation (16.0%), while Fe550D specifies a higher minimum yield strength (550 N/mm²) with 14.5% elongation. Your licensed structural engineer should specify the right grade based on your design drawings.',
    aTa: 'இரண்டும் அதிக நெகிழ்வுத்தன்மை கொண்ட D தரங்கள். Fe500D அதிக நீட்சித்திறனும் (16.0%), Fe550D அதிக வலிமையும் (550 N/mm²) கொண்டவை. உங்கள் கட்டமைப்புப் பொறியாளரின் பரிந்துரையைப் பின்பற்றவும்.',
  },
  {
    category: 'Quality',
    qEn: 'How can I verify Indrola’s BIS licence reference?',
    qTa: 'இன்ட்ரோலாவின் BIS உரிம எண்ணை எப்படிச் சரிபார்ப்பது?',
    aEn: 'Indrola’s existing website displays BIS licence reference CM/L - 0006545274. You can independently verify its current validity, manufacturing address, and approved grade scope anytime using the official BIS Care app or bis.gov.in.',
    aTa: 'இன்ட்ரோலா இணையதளம் CM/L - 0006545274 என்ற எண்ணைக் குறிப்பிடுகிறது. BIS Care செயலி அல்லது bis.gov.in வழியாக இதன் தற்போதைய செல்லுபடியை நேரடியாகச் சரிபார்க்கலாம்.',
  },
  {
    category: 'Quality',
    qEn: 'What in-house tests are performed on the steel?',
    qTa: 'ஆய்வகத்தில் என்னென்ன சோதனைகள் செய்யப்படுகின்றன?',
    aEn: 'Published in-house tests include chemical composition checks (Carbon, Sulphur, Phosphorus), yield/proof stress, ultimate tensile strength, percentage elongation, bend and re-bend tests, and fracture/surface crack inspection.',
    aTa: 'வேதியியல் பகுப்பாய்வு (கார்பன், சல்பர், பாஸ்பரஸ்), ஈல்டு மற்றும் டென்சைல் வலிமை, நீட்சித்திறன், பெண்ட் மற்றும் ரீ-பெண்ட் ஆகிய சோதனைகள் செய்யப்படுகின்றன.',
  },
  {
    category: 'Pricing & Supply',
    qEn: 'Why don’t you publish a fixed live price per kg on the website?',
    qTa: 'இணையதளத்தில் நிலையான கிலோ விலை ஏன் வெளியிடப்படவில்லை?',
    aEn: 'TMT steel rates shift daily with raw materials, regional tariffs, order volume, grade, and transport distance. Rather than displaying outdated figures, we provide direct current quotations through "Get Today’s Price".',
    aTa: 'மூலப்பொருள் மற்றும் போக்குவரத்துச் செலவுகளைப் பொறுத்து கம்பி விலை தினமும் மாறுபடுகிறது. எனவே பழைய விலைகளைத் தவிர்த்து "இன்றைய விலை அறிய" படிவம் மூலம் நேரடி மேற்கோள் வழங்குகிறோம்.',
  },
  {
    category: 'Pricing & Supply',
    qEn: 'Where is the Indrola manufacturing unit located?',
    qTa: 'இன்ட்ரோலா தொழிற்சாலை எங்கே அமைந்துள்ளது?',
    aEn: 'The registered and plant address is #28, Maniyakaranpalayam, Idigarai, Coimbatore – 641 022, Tamil Nadu, India.',
    aTa: '#28, மணியகாரன்பாளையம், இடிகரை, கோயம்புத்தூர் – 641 022, தமிழ்நாடு, இந்தியா.',
  },
  {
    category: 'Technical',
    qEn: 'Does the Steel Weight Calculator determine structural steel design?',
    qTa: 'எடை கணக்கீட்டாளர் கட்டிடத்திற்கான மொத்தக் கம்பி வடிவமைப்பைக் கணக்கிடுமா?',
    aEn: 'No. The calculator converts known bar diameters, lengths, and bar counts into approximate material weight (kg and metric tonnes) using nominal IS 1786 weights. Structural reinforcement quantities must always come from your engineer’s Bar Bending Schedule (BBS).',
    aTa: 'இல்லை. இது தெரிந்த கம்பி அளவு மற்றும் எண்ணிக்கையின் தோராயமான எடையை மட்டுமே கணக்கிடும். மொத்தக் கட்டுமான வடிவமைப்பு உங்கள் பொறியாளரின் BBS பட்டியலிலிருந்து வர வேண்டும்.',
  },
];
