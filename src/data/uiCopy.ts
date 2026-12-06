import type { LanguageMode } from './schemes';

export interface CitizenProfile {
  occupation: string;
  state: string;
  areaType: 'Rural' | 'Urban / Peri-Urban';
  incomeBracket: string;
  ageBracket: string;
  socialCategory: string;
  primaryNeed: string;
  customDescription: string;
}

export interface PresetPersona {
  id: string;
  label: Record<LanguageMode, string>;
  profile: CitizenProfile;
}

export const DEFAULT_PROFILE: CitizenProfile = {
  occupation: 'Rural Entrepreneur / Shopkeeper',
  state: 'Uttar Pradesh',
  areaType: 'Rural',
  incomeBracket: 'Below ₹1.5 Lakh / year',
  ageBracket: '26 – 40 years',
  socialCategory: 'EWS / General',
  primaryNeed: 'Business Loan & Equipment',
  customDescription: '',
};

export const PRESET_PERSONAS: PresetPersona[] = [
  {
    id: 'tailor-shg',
    label: {
      en: 'Rural Woman Starting Tailoring Shop',
      simple: 'Woman starting sewing work',
      hi: 'सिलाई दुकान शुरू करने वाली ग्रामीण महिला',
      te: 'టైలరింగ్ దుకాణం ప్రారంభించే గ్రామీణ మహిళ',
    },
    profile: {
      occupation: 'Woman SHG / Homemaker',
      state: 'Bihar',
      areaType: 'Rural',
      incomeBracket: 'Below ₹1.5 Lakh / year',
      ageBracket: '26 – 40 years',
      socialCategory: 'OBC',
      primaryNeed: 'Business Loan & Equipment',
      customDescription:
        'I belong to a village Self-Help Group and want ₹50,000 for two sewing machines and cloth stock.',
    },
  },
  {
    id: 'small-farmer',
    label: {
      en: 'Small Farmer Needing Irrigation & Crop Cover',
      simple: 'Farmer needing water pump & crop cover',
      hi: 'सिंचाई और फसल सुरक्षा चाहने वाले किसान',
      te: 'సౌర పంపు & పంట బీమా కోరుకునే చిన్న రైతు',
    },
    profile: {
      occupation: 'Farmer / Agricultural Worker',
      state: 'Madhya Pradesh',
      areaType: 'Rural',
      incomeBracket: 'Below ₹1.5 Lakh / year',
      ageBracket: '41 – 59 years',
      socialCategory: 'EWS / General',
      primaryNeed: 'Farming & Solar Support',
      customDescription:
        'I own 2 acres of farmland and spend too much on diesel water pumps. I also want crop weather protection.',
    },
  },
  {
    id: 'potter-artisan',
    label: {
      en: 'Village Potter Seeking Tools & Low-Interest Loan',
      simple: 'Potter needing tools & small loan',
      hi: 'औजार और कम ब्याज ऋण चाहने वाले कारीगर',
      te: 'పనిముట్లు & తక్కువ వడ్డీ రుణం కోరుకునే కుమ్మరి',
    },
    profile: {
      occupation: 'Artisan / Craftsperson',
      state: 'Rajasthan',
      areaType: 'Rural',
      incomeBracket: '₹1.5 Lakh – ₹3 Lakh / year',
      ageBracket: '26 – 40 years',
      socialCategory: 'OBC',
      primaryNeed: 'Tools, Skill & Certification',
      customDescription:
        'I make clay pots and want an electric potter wheel, toolkit help, and a small workshop loan.',
    },
  },
];

export const OCCUPATION_OPTIONS: Array<{ value: string; label: Record<LanguageMode, string> }> = [
  {
    value: 'Rural Entrepreneur / Shopkeeper',
    label: {
      en: 'Small Shop / Micro-Business',
      simple: 'Own a small shop or business',
      hi: 'छोटी दुकान / ग्रामीण व्यवसाय',
      te: 'చిన్న దుకాణం / గ్రామీణ వ్యాపారం',
    },
  },
  {
    value: 'Farmer / Agricultural Worker',
    label: {
      en: 'Farmer / Agriculture',
      simple: 'I grow crops or farm',
      hi: 'किसान / कृषि कार्य',
      te: 'రైతు / వ్యవసాయం',
    },
  },
  {
    value: 'Artisan / Craftsperson',
    label: {
      en: 'Traditional Artisan / Tailor / Mason',
      simple: 'Carpenter, tailor, potter, mason',
      hi: 'कारीगर / दर्जी / कुम्हार / राजमिस्त्री',
      te: 'చేతివృత్తిదారు / టైలర్ / కుమ్మరి / తాపీ మేస్త్రీ',
    },
  },
  {
    value: 'Woman SHG / Homemaker',
    label: {
      en: 'Woman / Self-Help Group Member',
      simple: 'Woman / Village group member',
      hi: 'महिला / स्व-सहायता समूह सदस्य',
      te: 'మహిళ / స్వయం సహాయక సంఘం సభ్యురాలు',
    },
  },
  {
    value: 'Youth / Student / Job Seeker',
    label: {
      en: 'Youth / Skill & Job Seeker',
      simple: 'Young person looking for work/training',
      hi: 'युवा / छात्र / रोजगार खोजकर्ता',
      te: 'యువత / నైపుణ్య & ఉద్యోగ అన్వేషకులు',
    },
  },
  {
    value: 'Daily Wage / Street Vendor',
    label: {
      en: 'Street Vendor / Daily Worker',
      simple: 'Street cart seller or daily worker',
      hi: 'रेहड़ी-पटरी विक्रेता / दैनिक कामगार',
      te: 'వీధి వ్యాపారి / రోజువారీ కూలీ',
    },
  },
];

export const INCOME_OPTIONS: Array<{ value: string; label: Record<LanguageMode, string> }> = [
  {
    value: 'Below ₹1.5 Lakh / year',
    label: {
      en: 'Below ₹1.5 Lakh / yr',
      simple: 'Under ₹12,500 / month',
      hi: '₹1.5 लाख सालाना से कम',
      te: 'ఏడాదికి ₹1.5 లక్షల లోపు',
    },
  },
  {
    value: '₹1.5 Lakh – ₹3 Lakh / year',
    label: {
      en: '₹1.5L – ₹3 Lakh / yr',
      simple: '₹12,500 – ₹25,000 / month',
      hi: '₹1.5 लाख – ₹3 लाख सालाना',
      te: 'ఏడాదికి ₹1.5 లక్షలు – ₹3 లక్షలు',
    },
  },
  {
    value: '₹3 Lakh – ₹8 Lakh / year',
    label: {
      en: '₹3L – ₹8 Lakh / yr',
      simple: '₹25,000 – ₹66,000 / month',
      hi: '₹3 लाख – ₹8 लाख सालाना',
      te: 'ఏడాదికి ₹3 లక్షలు – ₹8 లక్షలు',
    },
  },
  {
    value: 'Above ₹8 Lakh / year',
    label: {
      en: 'Above ₹8 Lakh / yr',
      simple: 'More than ₹66,000 / month',
      hi: '₹8 लाख सालाना से अधिक',
      te: 'ఏడాదికి ₹8 లక్షలకు పైగా',
    },
  },
];

export const AGE_OPTIONS: Array<{ value: string; label: Record<LanguageMode, string> }> = [
  {
    value: '15 – 25 years',
    label: {
      en: '15 – 25 yrs',
      simple: '15 – 25 years old',
      hi: '15 – 25 वर्ष',
      te: '15 – 25 సంవత్సరాలు',
    },
  },
  {
    value: '26 – 40 years',
    label: {
      en: '26 – 40 yrs',
      simple: '26 – 40 years old',
      hi: '26 – 40 वर्ष',
      te: '26 – 40 సంవత్సరాలు',
    },
  },
  {
    value: '41 – 59 years',
    label: {
      en: '41 – 59 yrs',
      simple: '41 – 59 years old',
      hi: '41 – 59 वर्ष',
      te: '41 – 59 సంవత్సరాలు',
    },
  },
  {
    value: '60+ years (Senior)',
    label: {
      en: '60+ yrs (Senior)',
      simple: '60 years or older',
      hi: '60+ वर्ष (वरिष्ठ नागरिक)',
      te: '60+ సంవత్సరాలు (సీనియర్)',
    },
  },
];

export const CATEGORY_OPTIONS: Array<{ value: string; label: Record<LanguageMode, string> }> = [
  {
    value: 'EWS / General',
    label: {
      en: 'General / EWS',
      simple: 'General / Low-Income',
      hi: 'सामान्य / आर्थिक रूप से कमजोर (EWS)',
      te: 'జనరల్ / ఆర్థికంగా వెనుకబడిన (EWS)',
    },
  },
  {
    value: 'OBC',
    label: { en: 'OBC', simple: 'OBC', hi: 'अन्य पिछड़ा वर्ग (OBC)', te: 'ఓబీసీ (OBC)' },
  },
  {
    value: 'SC / ST',
    label: { en: 'SC / ST', simple: 'SC / ST', hi: 'अनुसूचित जाति / जनजाति (SC/ST)', te: 'ఎస్సీ / ఎస్టీ (SC/ST)' },
  },
  {
    value: 'Minority / Differently-Abled',
    label: {
      en: 'Minority / Divyang',
      simple: 'Minority / Differently-Abled',
      hi: 'अल्पसंख्यक / दिव्यांग',
      te: 'మైనారిటీ / దివ్యాంగులు',
    },
  },
];

export const NEED_OPTIONS: Array<{ value: string; label: Record<LanguageMode, string> }> = [
  {
    value: 'Business Loan & Equipment',
    label: {
      en: 'Business Loan & Subsidy',
      simple: 'Money to start/grow work',
      hi: 'व्यापार ऋण और सब्सिडी',
      te: 'వ్యాపార రుణం & సబ్సిడీ',
    },
  },
  {
    value: 'Farming & Solar Support',
    label: {
      en: 'Farming, Pump & Crop Insurance',
      simple: 'Farm money, solar pump & crop safety',
      hi: 'खेती सहायता, सोलर पंप और फसल बीमा',
      te: 'వ్యవసాయ సాయం, సోలార్ పంపు & పంట బీమా',
    },
  },
  {
    value: 'Tools, Skill & Certification',
    label: {
      en: 'Free Training & Toolkits',
      simple: 'Learn a skill & get tools',
      hi: 'मुफ्त प्रशिक्षण और टूलकिट',
      te: 'ఉచిత శిక్షణ & పనిముట్ల కిట్',
    },
  },
  {
    value: 'Housing & Medical Care',
    label: {
      en: 'Home Grant & Hospital Cover',
      simple: 'Build house & free hospital care',
      hi: 'पक्का मकान और मुफ्त इलाज',
      te: 'పక్కా ఇల్లు & ఉచిత ఆసుపత్రి వైద్యం',
    },
  },
];

export const INDIAN_STATES: Array<{ value: string; label: Record<LanguageMode, string> }> = [
  {
    value: 'All India (Central Schemes)',
    label: {
      en: 'All India (Central Schemes)',
      simple: 'Anywhere in India',
      hi: 'पूरा भारत (केंद्रीय योजनाएं)',
      te: 'భారతదేశం మొత్తం (కేంద్ర పథకాలు)',
    },
  },
  { value: 'Andhra Pradesh', label: { en: 'Andhra Pradesh', simple: 'Andhra Pradesh', hi: 'आंध्र प्रदेश', te: 'ఆంధ్రప్రదేశ్' } },
  { value: 'Assam', label: { en: 'Assam', simple: 'Assam', hi: 'असम', te: 'అస్సాం' } },
  { value: 'Bihar', label: { en: 'Bihar', simple: 'Bihar', hi: 'बिहार', te: 'బీహార్' } },
  { value: 'Chhattisgarh', label: { en: 'Chhattisgarh', simple: 'Chhattisgarh', hi: 'छत्तीसगढ़', te: 'ఛత్తీస్‌గఢ్' } },
  { value: 'Gujarat', label: { en: 'Gujarat', simple: 'Gujarat', hi: 'गुजरात', te: 'గుజరాత్' } },
  { value: 'Haryana', label: { en: 'Haryana', simple: 'Haryana', hi: 'हरियाणा', te: 'హర్యానా' } },
  { value: 'Jharkhand', label: { en: 'Jharkhand', simple: 'Jharkhand', hi: 'झारखंड', te: 'జార్ఖండ్' } },
  { value: 'Karnataka', label: { en: 'Karnataka', simple: 'Karnataka', hi: 'कर्नाटक', te: 'కర్ణాటక' } },
  { value: 'Kerala', label: { en: 'Kerala', simple: 'Kerala', hi: 'केरल', te: 'కేరళ' } },
  { value: 'Madhya Pradesh', label: { en: 'Madhya Pradesh', simple: 'Madhya Pradesh', hi: 'मध्य प्रदेश', te: 'మధ్యప్రదేశ్' } },
  { value: 'Maharashtra', label: { en: 'Maharashtra', simple: 'Maharashtra', hi: 'महाराष्ट्र', te: 'మహారాష్ట్ర' } },
  { value: 'Odisha', label: { en: 'Odisha', simple: 'Odisha', hi: 'ओडिशा', te: 'ఒడిశా' } },
  { value: 'Punjab', label: { en: 'Punjab', simple: 'Punjab', hi: 'पंजाब', te: 'పంజాబ్' } },
  { value: 'Rajasthan', label: { en: 'Rajasthan', simple: 'Rajasthan', hi: 'राजस्थान', te: 'రాజస్థాన్' } },
  { value: 'Tamil Nadu', label: { en: 'Tamil Nadu', simple: 'Tamil Nadu', hi: 'तमिलनाडु', te: 'తమిళనాడు' } },
  { value: 'Telangana', label: { en: 'Telangana', simple: 'Telangana', hi: 'तेलंगाना', te: 'తెలంగాణ' } },
  { value: 'Uttar Pradesh', label: { en: 'Uttar Pradesh', simple: 'Uttar Pradesh', hi: 'उत्तर प्रदेश', te: 'ఉత్తరప్రదేశ్' } },
  { value: 'Uttarakhand', label: { en: 'Uttarakhand', simple: 'Uttarakhand', hi: 'उत्तराखंड', te: 'ఉత్తరాఖండ్' } },
  { value: 'West Bengal', label: { en: 'West Bengal', simple: 'West Bengal', hi: 'पश्चिम बंगाल', te: 'పశ్చిమ బెంగాల్' } },
];

export interface UiCopyShape {
  brandTitle: string;
  navFind: string;
  navEligibility: string;
  navDirectory: string;
  navHow: string;
  navCta: string;
  heroTag: string;
  heroHeadline: string;
  heroSub: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImgAlt: string;
  heroImgFallback: string;
  modeLabel: string;
  wizardSectionTag: string;
  wizardTitle: string;
  wizardSubtitle: string;
  presetHeading: string;
  stepOf: string;
  backBtn: string;
  nextBtn: string;
  submitBtn: string;
  loadingTitle: string;
  loadingSub: string;
  errorTitle: string;
  step1Title: string;
  step1Sub: string;
  step2Title: string;
  step2Sub: string;
  stateLabel: string;
  areaLabel: string;
  ruralLabel: string;
  urbanLabel: string;
  incomeLabel: string;
  step3Title: string;
  step3Sub: string;
  ageLabel: string;
  categoryLabel: string;
  step4Title: string;
  step4Sub: string;
  customNeedLabel: string;
  customNeedPlaceholder: string;
  matchedHeader: string;
  editAnswersBtn: string;
  noExactMatch: string;
  statusEligible: string;
  statusLikely: string;
  statusCheck: string;
  docsToPrepare: string;
  immediateNextStep: string;
  officialPortalBtn: string;
  safeguardTipsTitle: string;
  sectorsSectionTag: string;
  sectorsTitle: string;
  sectorsSub: string;
  directorySectionTag: string;
  directoryTitle: string;
  directorySub: string;
  searchPlaceholder: string;
  docsCountSuffix: string;
  noSearchMatchTitle: string;
  noSearchMatchSub: string;
  resetFiltersBtn: string;
  viewGuideBtn: string;
  listenLabel: string;
  stopListenLabel: string;
  askSectionTag: string;
  askTitle: string;
  askSub: string;
  commonQuestionsLabel: string;
  askPlaceholder: string;
  askSendBtn: string;
  guidanceBadge: string;
  drawerAgeLabel: string;
  drawerProcessingLabel: string;
  drawerHelplineLabel: string;
  drawerEligibilityTitle: string;
  drawerDocsTitle: string;
  drawerDocsReadySuffix: string;
  drawerDocsTapHint: string;
  drawerOptionalTag: string;
  drawerWhereToGet: string;
  drawerStepsTitle: string;
  drawerOfflinePrefix: string;
  drawerGoPortal: string;
  drawerQaSub: string;
  footerDisclaimer: string;
  footerQuickScheme: string;
}

export const UI_COPY: Record<LanguageMode, UiCopyShape> = {
  en: {
    brandTitle: 'ARTHRA 2.0',
    navFind: 'Eligibility Check',
    navEligibility: 'Citizen Sectors',
    navDirectory: 'Scheme Directory',
    navHow: 'Ask Helper',
    navCta: 'Check Eligibility',
    heroTag: 'Citizen Welfare & Livelihood Navigator',
    heroHeadline: 'Find government schemes you qualify for, in plain language.',
    heroSub:
      'Built for rural entrepreneurs, farmers, artisans, and economically weaker households. Check your eligibility in 4 simple steps, prepare the exact documents, and follow online or village CSC application steps.',
    heroPrimaryCta: 'Start 4-Step Eligibility Check',
    heroSecondaryCta: 'Browse All 12 Schemes',
    heroImgAlt: 'Rural entrepreneur reviewing government welfare application papers with a community service center facilitator',
    heroImgFallback: 'Citizen Service Center Assistance',
    modeLabel: 'Language & Reading Level',
    wizardSectionTag: '01. Personalized Eligibility Assessment',
    wizardTitle: 'Personalized Eligibility Assessment',
    wizardSubtitle:
      'Answer four short questions at your own pace—or pick a sample citizen profile—to get tailored scheme matches, required documents, and local application steps.',
    presetHeading: 'Try a sample citizen profile:',
    stepOf: 'Step',
    backBtn: 'Back',
    nextBtn: 'Continue',
    submitBtn: 'Find My Matching Schemes',
    loadingTitle: 'Matching your profile with official welfare schemes...',
    loadingSub: 'Checking eligibility rules, required documents, and local Common Service Centre options.',
    errorTitle: 'Could not complete scheme matching',
    step1Title: '1. Which best describes your work or household role?',
    step1Sub: 'Select one option that fits you best.',
    step2Title: '2. Location and annual household income',
    step2Sub: 'Many subsidies differ between rural Gram Panchayats and urban municipalities.',
    stateLabel: 'State / Region',
    areaLabel: 'Area Type',
    ruralLabel: 'Rural / Village',
    urbanLabel: 'Urban / Town',
    incomeLabel: 'Annual Household Income',
    step3Title: '3. Age group and special eligibility category',
    step3Sub: 'Certain schemes offer higher subsidies (up to 35%) or special tracks based on age or category.',
    ageLabel: 'Age Group',
    categoryLabel: 'Social / Welfare Category',
    step4Title: '4. Primary support you are looking for',
    step4Sub: 'Choose your main goal and optionally describe your exact need in plain words.',
    customNeedLabel: 'Describe your situation in your own words (optional)',
    customNeedPlaceholder: 'Example: I want to start a small dairy or tailoring unit in my village and have Aadhaar + bank account.',
    matchedHeader: 'Personalized Citizen Matches',
    editAnswersBtn: 'Edit Answers',
    noExactMatch: 'No exact matches were returned for this combination. Try editing your answers or browsing the full scheme directory below.',
    statusEligible: 'Eligible',
    statusLikely: 'Likely Eligible',
    statusCheck: 'Check Criteria',
    docsToPrepare: 'Documents to Prepare First',
    immediateNextStep: 'Immediate Next Step',
    officialPortalBtn: 'Official Portal',
    safeguardTipsTitle: 'Helpful Safeguard & Document Tips',
    sectorsSectionTag: '02. Built Around Real Citizen Livelihoods',
    sectorsTitle: 'Clear pathways by livelihood and household need',
    sectorsSub: 'Select a livelihood area to filter matching schemes, document checklists, and local office steps.',
    directorySectionTag: '03. Official Welfare Directory',
    directoryTitle: 'Official Welfare Scheme Directory',
    directorySub: 'Explore verified Central & Rural livelihood, housing, healthcare, and skill schemes with full document checklists.',
    searchPlaceholder: 'Search by need, crop, tailoring, loan, housing...',
    docsCountSuffix: 'docs',
    noSearchMatchTitle: 'No schemes match your search',
    noSearchMatchSub: 'Try clearing your search or switching back to All Schemes.',
    resetFiltersBtn: 'Reset Filters',
    viewGuideBtn: 'View Guide & Documents',
    listenLabel: 'Listen',
    stopListenLabel: 'Stop Audio',
    askSectionTag: '04. Plain-Language Citizen Helper',
    askTitle: 'Plain-Language Scheme Helper',
    askSub: 'Confused by bank terms, missing documents, or portal steps? Ask any question below and get clear guidance with both online and local CSC options.',
    commonQuestionsLabel: 'Common citizen questions:',
    askPlaceholder: 'Ask anything in simple words (e.g., Do I need collateral for a ₹50,000 loan?)',
    askSendBtn: 'Ask Guide',
    guidanceBadge: 'ARTHRA 2.0 Guidance',
    drawerAgeLabel: 'Age',
    drawerProcessingLabel: 'Processing',
    drawerHelplineLabel: 'Helpline',
    drawerEligibilityTitle: 'Who Can Apply (Eligibility)',
    drawerDocsTitle: 'Required Documents & Where to Get Them',
    drawerDocsReadySuffix: 'ready',
    drawerDocsTapHint: 'Tap each document you already have to track your readiness:',
    drawerOptionalTag: '(If applicable)',
    drawerWhereToGet: 'Where to obtain',
    drawerStepsTitle: 'Step-by-Step Application Assistance',
    drawerOfflinePrefix: 'No smartphone / Offline help:',
    drawerGoPortal: 'Go to Official Portal',
    drawerQaSub: 'Ask any question about this scheme in plain words—we explain both online and local CSC options.',
    footerDisclaimer:
      'Citizen Welfare Access Prototype. Always verify final terms and submit applications exclusively through official .gov.in portals, authorized bank branches, or Common Service Centres (CSCs).',
    footerQuickScheme: 'PM MUDRA Guide',
  },
  simple: {
    brandTitle: 'ARTHRA 2.0',
    navFind: 'Check What Fits Me',
    navEligibility: 'Real Examples',
    navDirectory: 'All Schemes',
    navHow: 'Ask Question',
    navCta: 'Start Check',
    heroTag: 'Easy Guide to Government Help',
    heroHeadline: 'Find government money, loans, and help meant for you.',
    heroSub:
      'No confusing legal words. Answer 4 easy questions to see which government schemes match your work and family, what papers you need, and where to apply near your home.',
    heroPrimaryCta: 'Check What Help Fits Me',
    heroSecondaryCta: 'See All 12 Schemes',
    heroImgAlt: 'Citizen reviewing easy scheme papers with a local center helper',
    heroImgFallback: 'Village Help Center Support',
    modeLabel: 'Choose Language',
    wizardSectionTag: '01. Easy Scheme Finder',
    wizardTitle: 'Easy 4-Step Scheme Finder',
    wizardSubtitle:
      'Tap the boxes that match your life. We will show you which schemes fit, what papers to carry, and how to apply at your village CSC or bank.',
    presetHeading: 'Quick examples you can test:',
    stepOf: 'Part',
    backBtn: 'Go Back',
    nextBtn: 'Next Step',
    submitBtn: 'Show My Schemes',
    loadingTitle: 'Finding the best schemes for you...',
    loadingSub: 'Checking simple rules and listing the papers you need.',
    errorTitle: 'Could not check schemes right now',
    step1Title: '1. What work do you do?',
    step1Sub: 'Tap the box that matches your daily work.',
    step2Title: '2. Where do you live and what is your family income?',
    step2Sub: 'Village and city rules can be different for some help programs.',
    stateLabel: 'Your State',
    areaLabel: 'Village or Town',
    ruralLabel: 'Village / Rural',
    urbanLabel: 'Town / City',
    incomeLabel: 'Family Income per Year',
    step3Title: '3. Your age group and category',
    step3Sub: 'Some groups get extra subsidy or special loan discounts.',
    ageLabel: 'Your Age',
    categoryLabel: 'Category',
    step4Title: '4. What kind of help do you need right now?',
    step4Sub: 'Tap what you need most, or write a short note below.',
    customNeedLabel: 'Or write in your own words (optional)',
    customNeedPlaceholder: 'Example: I want ₹50,000 to buy two sewing machines in my village.',
    matchedHeader: 'Schemes That Fit You',
    editAnswersBtn: 'Change Answers',
    noExactMatch: 'No exact match found. Try changing your answers or look at all 12 schemes below.',
    statusEligible: 'You Qualify',
    statusLikely: 'Likely Fits',
    statusCheck: 'Check Rules',
    docsToPrepare: 'Papers You Need First',
    immediateNextStep: 'What To Do First',
    officialPortalBtn: 'Official Website',
    safeguardTipsTitle: 'Important Tips to Stay Safe',
    sectorsSectionTag: '02. Real Citizen Examples',
    sectorsTitle: 'Pick your type of work to see matching help',
    sectorsSub: 'Tap any photo below to see schemes, papers, and local office steps for that work.',
    directorySectionTag: '03. All Schemes',
    directoryTitle: 'List of Government Help Schemes',
    directorySub: 'Click any scheme below to read simple steps, check your papers, or hear it read aloud.',
    searchPlaceholder: 'Type what you need (loan, house, farm, health)...',
    docsCountSuffix: 'papers',
    noSearchMatchTitle: 'Nothing found for that search',
    noSearchMatchSub: 'Clear the search box or tap All Help to see every scheme.',
    resetFiltersBtn: 'Show All Schemes',
    viewGuideBtn: 'See Steps & Papers',
    listenLabel: 'Read Aloud',
    stopListenLabel: 'Stop Voice',
    askSectionTag: '04. Ask Any Question',
    askTitle: 'Ask Any Question in Simple Words',
    askSub: 'Do not understand a bank word or paper? Ask below in simple words and get a clear answer.',
    commonQuestionsLabel: 'Tap a common question:',
    askPlaceholder: 'Type your doubt here (for example: Where do I apply without internet?)',
    askSendBtn: 'Get Simple Answer',
    guidanceBadge: 'Simple Guide',
    drawerAgeLabel: 'Age',
    drawerProcessingLabel: 'Time Needed',
    drawerHelplineLabel: 'Free Phone',
    drawerEligibilityTitle: 'Who Can Get This Help',
    drawerDocsTitle: 'Papers Needed & Where To Get Them',
    drawerDocsReadySuffix: 'ready',
    drawerDocsTapHint: 'Tick the papers you already have:',
    drawerOptionalTag: '(Only if needed)',
    drawerWhereToGet: 'Where to get this',
    drawerStepsTitle: 'Easy Steps to Apply',
    drawerOfflinePrefix: 'Without smartphone / In person:',
    drawerGoPortal: 'Open Official Website',
    drawerQaSub: 'Ask anything about this scheme in simple words.',
    footerDisclaimer:
      'Easy citizen guide. Always apply only on official .gov.in websites, at your bank branch, or at a village Common Service Centre (CSC).',
    footerQuickScheme: 'MUDRA Loan Guide',
  },
  hi: {
    brandTitle: 'अर्थ्रा 2.0 (ARTHRA)',
    navFind: 'पात्रता जांच',
    navEligibility: 'नागरिक क्षेत्र',
    navDirectory: 'योजना सूची',
    navHow: 'सहायक से पूछें',
    navCta: 'पात्रता जांचें',
    heroTag: 'सरकारी कल्याण एवं आजीविका मार्गदर्शक',
    heroHeadline: 'अपनी पात्रता के अनुसार सही सरकारी योजनाएं सरल भाषा में जानें।',
    heroSub:
      'ग्रामीण उद्यमियों, किसानों, कारीगरों और आर्थिक रूप से कमजोर परिवारों के लिए। 4 आसान चरणों में अपनी पात्रता जांचें, जरूरी कागजात समझें और नजदीकी जन सेवा केंद्र (CSC) या ऑनलाइन आवेदन की पूरी प्रक्रिया देखें।',
    heroPrimaryCta: '4-चरणीय पात्रता जांच शुरू करें',
    heroSecondaryCta: 'सभी 12 योजनाएं देखें',
    heroImgAlt: 'ग्रामीण उद्यमी जन सेवा केंद्र सहायक के साथ आवेदन पत्र देखते हुए',
    heroImgFallback: 'जन सेवा केंद्र सहायता',
    modeLabel: 'भाषा और सरलता स्तर',
    wizardSectionTag: '01. व्यक्तिगत पात्रता जांच',
    wizardTitle: 'व्यक्तिगत योजना एवं पात्रता जांच',
    wizardSubtitle:
      'अपने काम और परिवार से जुड़े 4 आसान सवालों के जवाब दें—या नीचे दिए उदाहरण चुनें—और तुरंत सही योजनाएं व जरूरी दस्तावेज जानें।',
    presetHeading: 'तुरंत परीक्षण के लिए उदाहरण चुनें:',
    stepOf: 'चरण',
    backBtn: 'पीछे जाएं',
    nextBtn: 'आगे बढ़ें',
    submitBtn: 'मेरी योजनाएं खोजें',
    loadingTitle: 'आपके लिए उपयुक्त सरकारी योजनाओं की जांच हो रही है...',
    loadingSub: 'पात्रता नियम, दस्तावेज सूची और नजदीकी CSC/बैंक विकल्प तैयार किए जा रहे हैं।',
    errorTitle: 'योजना मिलान में समस्या आई',
    step1Title: '1. आपका मुख्य काम या पहचान क्या है?',
    step1Sub: 'एक विकल्प चुनें जो आपके काम से सबसे ज्यादा मेल खाता हो।',
    step2Title: '2. आपका राज्य, क्षेत्र और सालाना पारिवारिक आय',
    step2Sub: 'कई योजनाएं ग्रामीण परिवारों और कम आय वर्ग को विशेष सब्सिडी देती हैं।',
    stateLabel: 'राज्य चुनें',
    areaLabel: 'निवास क्षेत्र',
    ruralLabel: 'ग्रामीण (गांव)',
    urbanLabel: 'शहरी / कस्बा',
    incomeLabel: 'अनुमानित सालाना परिवार आय',
    step3Title: '3. आयु वर्ग और सामाजिक श्रेणी',
    step3Sub: 'कुछ योजनाओं में आयु या विशेष श्रेणी के लिए अधिक सब्सिडी मिलती है।',
    ageLabel: 'आयु वर्ग',
    categoryLabel: 'सामाजिक / कल्याण श्रेणी',
    step4Title: '4. अभी आपको किस तरह की सरकारी सहायता चाहिए?',
    step4Sub: 'अपना मुख्य लक्ष्य चुनें या नीचे अपने शब्दों में लिखें।',
    customNeedLabel: 'या अपनी स्थिति अपने शब्दों में लिखें (वैकल्पिक)',
    customNeedPlaceholder: 'उदाहरण: मैं गांव में ₹50,000 में सिलाई या आटा चक्की शुरू करना चाहता/चाहती हूं...',
    matchedHeader: 'आपके प्रोफाइल के अनुसार व्यक्तिगत सिफारिशें',
    editAnswersBtn: 'उत्तर बदलें',
    noExactMatch: 'इस विवरण के लिए सटीक योजना नहीं मिली। कृपया उत्तर बदलें या नीचे पूरी सूची देखें।',
    statusEligible: 'पात्र',
    statusLikely: 'संभावित पात्र',
    statusCheck: 'शर्तें जांचें',
    docsToPrepare: 'सबसे जरूरी कागजात',
    immediateNextStep: 'पहला अगला कदम',
    officialPortalBtn: 'आधिकारिक पोर्टल',
    safeguardTipsTitle: 'महत्वपूर्ण सुरक्षा और कागजात सुझाव',
    sectorsSectionTag: '02. हर नागरिक वर्ग के लिए सरल मार्गदर्शन',
    sectorsTitle: 'अपने काम के अनुसार सही सहायता चुनें',
    sectorsSub: 'किसी भी क्षेत्र पर क्लिक करके उससे जुड़ी सरकारी योजनाएं और दस्तावेज देखें।',
    directorySectionTag: '03. आधिकारिक योजना निर्देशिका',
    directoryTitle: 'प्रमुख सरकारी कल्याण योजनाएं',
    directorySub: 'किसी भी योजना पर क्लिक करके उसकी पात्रता, जरूरी कागजात और आवेदन के चरण पूरी तरह हिंदी में देखें या सुनें।',
    searchPlaceholder: 'खोजें: ऋण, सिलाई, किसान, आवास, इलाज...',
    docsCountSuffix: 'कागजात',
    noSearchMatchTitle: 'कोई योजना इस खोज से मेल नहीं खाती',
    noSearchMatchSub: 'कृपया दूसरा शब्द आज़माएं या सभी योजनाएं देखें।',
    resetFiltersBtn: 'सभी योजनाएं दिखाएं',
    viewGuideBtn: 'कागजात व चरण देखें',
    listenLabel: 'सुनें',
    stopListenLabel: 'आवाज़ बंद करें',
    askSectionTag: '04. सरल भाषा सहायता केंद्र',
    askTitle: 'सरल भाषा में योजना सहायक से पूछें',
    askSub: 'सरकारी फॉर्म, कागजात, बैंक प्रक्रिया या नजदीकी जन सेवा केंद्र (CSC) के बारे में कोई भी सवाल पूछें।',
    commonQuestionsLabel: 'आम नागरिक सवाल (क्लिक करें):',
    askPlaceholder: 'अपना सवाल सरल शब्दों में लिखें (जैसे: क्या ₹50,000 लोन के लिए गारंटी चाहिए?)',
    askSendBtn: 'उत्तर जानें',
    guidanceBadge: 'अर्थ्रा 2.0 मार्गदर्शन',
    drawerAgeLabel: 'आयु',
    drawerProcessingLabel: 'अनुमानित समय',
    drawerHelplineLabel: 'हेल्पलाइन',
    drawerEligibilityTitle: 'कौन आवेदन कर सकता है (पात्रता)',
    drawerDocsTitle: 'जरूरी कागजात और उन्हें कहां से बनवाएं',
    drawerDocsReadySuffix: 'तैयार',
    drawerDocsTapHint: 'आपके पास जो कागज मौजूद हैं उन पर टिक करें:',
    drawerOptionalTag: '(यदि लागू हो)',
    drawerWhereToGet: 'कहां से बनवाएं',
    drawerStepsTitle: 'आवेदन करने के आसान चरण (ऑनलाइन व ऑफलाइन)',
    drawerOfflinePrefix: 'बिना स्मार्टफोन / ऑफलाइन मदद:',
    drawerGoPortal: 'आधिकारिक वेबसाइट खोलें',
    drawerQaSub: 'इस योजना से जुड़ा कोई भी संदेह सरल शब्दों में पूछें—ऑनलाइन और CSC दोनों विकल्प मिलेंगे।',
    footerDisclaimer:
      'नागरिक कल्याण मार्गदर्शन प्रोटोटाइप। अंतिम आवेदन केवल आधिकारिक .gov.in पोर्टल, नजदीकी जन सेवा केंद्र (CSC) या बैंक शाखा के माध्यम से ही करें।',
    footerQuickScheme: 'पीएम मुद्रा गाइड',
  },
  te: {
    brandTitle: 'అర్థ్రా 2.0 (ARTHRA)',
    navFind: 'అర్హత తనిఖీ',
    navEligibility: 'పౌర విభాగాలు',
    navDirectory: 'పథకాల జాబితా',
    navHow: 'సహాయకుడిని అడగండి',
    navCta: 'అర్హత చూడండి',
    heroTag: 'ప్రభుత్వ సంక్షేమ & జీవనోపాధి మార్గదర్శి',
    heroHeadline: 'మీకు అర్హత ఉన్న ప్రభుత్వ పథకాలను సులభమైన తెలుగులో తెలుసుకోండి.',
    heroSub:
      'గ్రామీణ వ్యాపారులు, రైతులు, చేతివృత్తిదారులు మరియు ఆర్థికంగా వెనుకబడిన కుటుంబాల కోసం. 4 సులభమైన దశల్లో మీ అర్హతను తనిఖీ చేయండి, అవసరమైన పత్రాలు సిద్ధం చేసుకోండి మరియు ఆన్‌లైన్ లేదా గ్రామ మీసేవ/CSC ద్వారా దరఖాస్తు విధానాన్ని తెలుసుకోండి.',
    heroPrimaryCta: '4-దశల అర్హత తనిఖీ ప్రారంభించండి',
    heroSecondaryCta: 'అన్ని 12 పథకాలు చూడండి',
    heroImgAlt: 'గ్రామీణ వ్యాపారి సేవా కేంద్రం సహాయకుడితో ప్రభుత్వ పథక దరఖాస్తు పత్రాలను పరిశీలిస్తున్న దృశ్యం',
    heroImgFallback: 'పౌర సేవా కేంద్రం సహాయం',
    modeLabel: 'భాష మరియు పఠన స్థాయి',
    wizardSectionTag: '01. వ్యక్తిగత అర్హత తనిఖీ',
    wizardTitle: 'వ్యక్తిగత పథకం & అర్హత అంచనా',
    wizardSubtitle:
      'మీ పని మరియు కుటుంబ వివరాల గురించి 4 చిన్న ప్రశ్నలకు సమాధానం ఇవ్వండి—లేదా కింది ఉదాహరణ ప్రొఫైల్‌ను ఎంచుకోండి—తక్షణమే మీకు సరిపోయే పథకాలు, కావాల్సిన పత్రాలు మరియు దరఖాస్తు దశలను పొందండి.',
    presetHeading: 'వెంటనే పరీక్షించడానికి ఉదాహరణను ఎంచుకోండి:',
    stepOf: 'దశ',
    backBtn: 'వెనుకకు',
    nextBtn: 'ముందుకు వెళ్లండి',
    submitBtn: 'నాకు సరిపోయే పథకాలు చూపించు',
    loadingTitle: 'మీ వివరాలకు సరిపోయే ప్రభుత్వ పథకాలను వెతుకుతున్నాము...',
    loadingSub: 'అర్హత నియమాలు, అవసరమైన పత్రాలు మరియు సమీప మీసేవ/CSC వివరాలను తనిఖీ చేస్తున్నాము.',
    errorTitle: 'పథకాల అంచనా పూర్తి కాలేదు',
    step1Title: '1. మీ ప్రధాన వృత్తి లేదా కుటుంబ పాత్ర ఏమిటి?',
    step1Sub: 'మీ రోజువారీ పనికి సరిపోయే ఒక ఎంపికను ఎంచుకోండి.',
    step2Title: '2. మీ రాష్ట్రం, ప్రాంతం మరియు కుటుంబ వార్షిక ఆదాయం',
    step2Sub: 'గ్రామీణ పంచాయతీలు మరియు పట్టణ ప్రాంతాలకు కొన్ని సబ్సిడీలు వేరుగా ఉంటాయి.',
    stateLabel: 'రాష్ట్రం ఎంచుకోండి',
    areaLabel: 'నివాస ప్రాంతం',
    ruralLabel: 'గ్రామీణ (పల్లె)',
    urbanLabel: 'పట్టణ / నగర ప్రాంతం',
    incomeLabel: 'కుటుంబ వార్షిక ఆదాయం',
    step3Title: '3. వయసు మరియు ప్రత్యేక అర్హత విభాగం',
    step3Sub: 'వయసు లేదా సామాజిక వర్గాన్ని బట్టి కొన్ని పథకాల్లో 35% వరకు అదనపు సబ్సిడీ లభిస్తుంది.',
    ageLabel: 'వయసు విభాగం',
    categoryLabel: 'సామాజిక / సంక్షేమ వర్గం',
    step4Title: '4. ప్రస్తుతం మీకు ఎలాంటి ప్రభుత్వ సహాయం కావాలి?',
    step4Sub: 'మీ ప్రధాన అవసరాన్ని ఎంచుకోండి లేదా కింద మీ సొంత మాటల్లో రాయండి.',
    customNeedLabel: 'లేదా మీ అవసరాన్ని మీ సొంత మాటల్లో రాయండి (ఐచ్ఛికం)',
    customNeedPlaceholder: 'ఉదాహరణ: మా గ్రామంలో ₹50,000 తో టైలరింగ్ లేదా చిన్న దుకాణం ప్రారంభించాలనుకుంటున్నాను...',
    matchedHeader: 'మీ ప్రొఫైల్‌కు సరిపోయే పథకాలు',
    editAnswersBtn: 'సమాధానాలు మార్చండి',
    noExactMatch: 'ఈ వివరాలకు ఖచ్చితమైన పథకాలు దొరకలేదు. దయచేసి సమాధానాలు మార్చండి లేదా కింది పూర్తి జాబితా చూడండి.',
    statusEligible: 'అర్హులు',
    statusLikely: 'అర్హత ఉండవచ్చు',
    statusCheck: 'నియమాలు చూడండి',
    docsToPrepare: 'ముందుగా సిద్ధం చేయాల్సిన పత్రాలు',
    immediateNextStep: 'వెంటనే చేయాల్సిన మొదటి పని',
    officialPortalBtn: 'అధికారిక పోర్టల్',
    safeguardTipsTitle: 'ముఖ్యమైన జాగ్రత్తలు & పత్రాల సూచనలు',
    sectorsSectionTag: '02. వాస్తవ జీవనోపాధి మార్గాలు',
    sectorsTitle: 'మీ వృత్తిని బట్టి సరైన సహాయాన్ని ఎంచుకోండి',
    sectorsSub: 'ఏదైనా విభాగంపై క్లిక్ చేసి సంబంధిత పథకాలు, పత్రాల జాబితా మరియు కార్యాలయ దశలను చూడండి.',
    directorySectionTag: '03. అధికారిక పథకాల జాబితా',
    directoryTitle: 'ప్రభుత్వ సంక్షేమ పథకాల పూర్తి వివరాలు',
    directorySub: 'ఏదైనా పథకంపై క్లిక్ చేసి అర్హత, కావాల్సిన పత్రాలు మరియు దరఖాస్తు విధానాన్ని తెలుగులో చదవండి లేదా వినండి.',
    searchPlaceholder: 'వెతకండి: రుణం, టైలరింగ్, రైతు, ఇల్లు, వైద్యం...',
    docsCountSuffix: 'పత్రాలు',
    noSearchMatchTitle: 'మీ శోధనకు సరిపోయే పథకాలు లేవు',
    noSearchMatchSub: 'దయచేసి వేరే పదంతో వెతకండి లేదా అన్ని పథకాలను చూడండి.',
    resetFiltersBtn: 'అన్ని పథకాలు చూపించు',
    viewGuideBtn: 'వివరాలు & పత్రాలు చూడండి',
    listenLabel: 'వినండి',
    stopListenLabel: 'ఆపండి',
    askSectionTag: '04. సులభ భాషా సహాయ కేంద్రం',
    askTitle: 'తెలుగులో పథక సహాయకుడిని అడగండి',
    askSub: 'బ్యాంకు నియమాలు, లేని పత్రాలు లేదా సమీప మీసేవ/CSC కేంద్రం గురించి ఏ సందేహమైనా అడగండి.',
    commonQuestionsLabel: 'సాధారణ పౌర ప్రశ్నలు (క్లిక్ చేయండి):',
    askPlaceholder: 'మీ సందేహాన్ని సాధారణ మాటల్లో రాయండి (ఉదా: ₹50,000 రుణానికి పూచీకత్తు అవసరమా?)',
    askSendBtn: 'సమాధానం పొందండి',
    guidanceBadge: 'అర్థ్రా 2.0 మార్గదర్శనం',
    drawerAgeLabel: 'వయసు',
    drawerProcessingLabel: 'సమయం',
    drawerHelplineLabel: 'హెల్ప్‌లైన్',
    drawerEligibilityTitle: 'ఎవరు దరఖాస్తు చేయవచ్చు (అర్హత)',
    drawerDocsTitle: 'అవసరమైన పత్రాలు & ఎక్కడ పొందాలి',
    drawerDocsReadySuffix: 'సిద్ధం',
    drawerDocsTapHint: 'మీ దగ్గర ఉన్న పత్రాలపై టిక్ చేయండి:',
    drawerOptionalTag: '(అవసరమైతే మాత్రమే)',
    drawerWhereToGet: 'ఎక్కడ పొందాలి',
    drawerStepsTitle: 'దరఖాస్తు చేసే సులభ దశలు (ఆన్‌లైన్ & ఆఫ్‌లైన్)',
    drawerOfflinePrefix: 'స్మార్ట్‌ఫోన్ లేకపోతే / ప్రత్యక్ష సహాయం:',
    drawerGoPortal: 'అధికారిక వెబ్‌సైట్ తెరవండి',
    drawerQaSub: 'ఈ పథకం గురించి ఏ సందేహమైనా సాధారణ మాటల్లో అడగండి—ఆన్‌లైన్ మరియు CSC దారులు చెబుతాము.',
    footerDisclaimer:
      'పౌర సంక్షేమ మార్గదర్శన నమూనా. తుది నిబంధనలను నిర్ధారించుకుని అధికారిక .gov.in పోర్టల్, బ్యాంకు శాఖ లేదా మీసేవ/CSC కేంద్రం ద్వారా మాత్రమే దరఖాస్తు చేయండి.',
    footerQuickScheme: 'పీఎం ముద్రా గైడ్',
  },
};
