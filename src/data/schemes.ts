export type SchemeSector =
  | 'enterprise'
  | 'agriculture'
  | 'artisan'
  | 'women'
  | 'housing_health'
  | 'skills';

export type LanguageMode = 'en' | 'simple' | 'hi' | 'te';

export interface DocumentGuide {
  name: string;
  whereToGet: string;
  required: boolean;
}

export interface ApplicationStep {
  step: number;
  title: string;
  detail: string;
  offlineOption: string;
}

export interface WelfareScheme {
  id: string;
  name: string;
  hindiName: string;
  ministry: string;
  sector: SchemeSector;
  sectorLabel: string;
  benefitHeadline: string;
  benefitHindi: string;
  plainSummary: string;
  easyReadSummary: string;
  hindiSummary: string;
  targetGroups: string[];
  eligibilityRules: string[];
  incomeLimitNote: string;
  ageRange: string;
  documents: DocumentGuide[];
  applicationSteps: ApplicationStep[];
  officialPortal: string;
  helpline: string;
  estimatedTime: string;
}

export const SECTOR_LABELS: Record<SchemeSector | 'all', Record<LanguageMode, string>> = {
  all: { en: 'All Schemes', simple: 'All Help', hi: 'सभी योजनाएँ', te: 'అన్ని పథకాలు' },
  enterprise: { en: 'Business & Loans', simple: 'Start a Business', hi: 'व्यापार और ऋण', te: 'వ్యాపారం & రుణాలు' },
  agriculture: { en: 'Farming & Crops', simple: 'Farm Help', hi: 'खेती और किसान', te: 'వ్యవసాయం & పంటలు' },
  artisan: { en: 'Artisans & Craft', simple: 'Work & Tools', hi: 'कारीगर और शिल्प', te: 'చేతివృత్తులు & పనిముట్లు' },
  women: { en: 'Women & SHG', simple: 'Women Support', hi: 'महिला एवं समूह', te: 'మహిళలు & స్వయం సహాయక సంఘాలు' },
  housing_health: { en: 'Housing & Health', simple: 'Home & Doctor', hi: 'आवास और स्वास्थ्य', te: 'ఇల్లు & ఆరోగ్యం' },
  skills: { en: 'Youth & Skills', simple: 'Learn a Skill', hi: 'कौशल और शिक्षा', te: 'యువత & నైపుణ్య శిక్షణ' },
};

export const WELFARE_SCHEMES: WelfareScheme[] = [
  {
    id: 'pm-mudra',
    name: 'Pradhan Mantri MUDRA Yojana (PMMY)',
    hindiName: 'प्रधानमंत्री मुद्रा योजना',
    ministry: 'Ministry of Finance',
    sector: 'enterprise',
    sectorLabel: 'Business & Loans',
    benefitHeadline: '₹50,000 to ₹10,00,000 Collateral-Free Business Loan',
    benefitHindi: '₹50,000 से ₹10,00,000 तक बिना गारंटी व्यापार ऋण',
    plainSummary:
      'Provides collateral-free institutional loans for small shopkeepers, rural micro-enterprises, tailoring units, food stalls, and service providers under Shishu, Kishore, and Tarun tiers.',
    easyReadSummary:
      'You can borrow money from a bank to start or grow a small shop or work unit. You do not need to pledge land or gold as security.',
    hindiSummary:
      'छोटे दुकानदारों, ग्रामीण उद्यमियों, सिलाई केंद्रों और छोटे कारखानों को बिना किसी जमीन या सोने की गारंटी के बैंक से आसान व्यापार ऋण मिलता है।',
    targetGroups: ['Rural Entrepreneurs', 'Small Shopkeepers', 'Micro-Enterprises', 'Women Founders'],
    eligibilityRules: [
      'Any Indian citizen aged 18 years or older with a non-farm income-generating business plan.',
      'Covers trading, manufacturing, small services, dairy/poultry allied business, and transport.',
      'No existing bank loan default record.',
    ],
    incomeLimitNote: 'No strict income ceiling; focused on micro & small enterprises.',
    ageRange: '18 – 65 years',
    documents: [
      { name: 'Aadhaar Card & PAN Card', whereToGet: 'Nearest Aadhaar Seva Kendra or CSC', required: true },
      { name: 'Passport-size Photographs (2)', whereToGet: 'Local photo studio', required: true },
      { name: 'Address Proof (Voter ID / Electricity Bill)', whereToGet: 'Gram Panchayat or Municipal office', required: true },
      { name: 'Simple 1-Page Business Plan / Quotation', whereToGet: 'CSC or Bank Mitra helps draft this free of cost', required: true },
      { name: 'Udyam Registration Certificate', whereToGet: 'Free at udyamregistration.gov.in or local CSC', required: false },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Choose your loan tier (Shishu / Kishore / Tarun)',
        detail: 'Pick Shishu if you need up to ₹50,000 to start, Kishore for ₹50,000–₹5 Lakh, or Tarun up to ₹10 Lakh.',
        offlineOption: 'Ask a Bank Mitra or CSC operator to help pick the right tier.',
      },
      {
        step: 2,
        title: 'Prepare your machine or stock quotation',
        detail: 'Get a simple price quote from the seller for the sewing machine, shop stock, or equipment you want to buy.',
        offlineOption: 'A handwritten/stamped estimate from a local supplier works at rural bank branches.',
      },
      {
        step: 3,
        title: 'Submit via JanSamarth Portal or Bank Branch',
        detail: 'Apply online at jansamarth.in using Aadhaar OTP and select your nearest public sector or gramin bank.',
        offlineOption: 'Walk into your nearest SBI, Regional Rural Bank, or Cooperative Bank and ask for the MUDRA Loan Form.',
      },
    ],
    officialPortal: 'https://www.jansamarth.in',
    helpline: '1800-180-1111',
    estimatedTime: '15 – 25 days',
  },
  {
    id: 'pm-vishwakarma',
    name: 'PM Vishwakarma Scheme',
    hindiName: 'पीएम विश्वकर्मा योजना',
    ministry: 'Ministry of Micro, Small & Medium Enterprises',
    sector: 'artisan',
    sectorLabel: 'Artisans & Craft',
    benefitHeadline: '₹15,000 Free Toolkit Grant + ₹3,00,000 Loan at 5% Interest',
    benefitHindi: '₹15,000 टूलकिट सहायता + 5% ब्याज पर ₹3,00,000 ऋण',
    plainSummary:
      'Supports 18 traditional trades including carpenters, potters, tailors, blacksmiths, cobblers, weavers, and masons with skill training, ₹500/day stipend, ₹15,000 toolkit e-voucher, and low-interest loans.',
    easyReadSummary:
      'If you work with your hands as a tailor, potter, carpenter, mason, or weaver, you get free training, money for tools, and a low-cost loan.',
    hindiSummary:
      'बढ़ई, कुम्हार, दर्जी, लोहार, मोची, बुनकर और राजमिस्त्री जैसे 18 पारंपरिक कारीगरों को प्रशिक्षण, ₹500 प्रतिदिन भत्ता, ₹15,000 टूलकिट और 5% ब्याज पर ऋण मिलता है।',
    targetGroups: ['Traditional Artisans', 'Tailors', 'Potters & Carpenters', 'Rural Craftspeople'],
    eligibilityRules: [
      'Must work in one of the 18 eligible traditional self-employed crafts.',
      'Minimum age 18 years on the date of registration.',
      'Only one member per family can register; applicant must not have taken PMEGP/MUDRA in the last 5 years.',
    ],
    incomeLimitNote: 'Open to self-employed artisans; no government service employees in family.',
    ageRange: '18+ years',
    documents: [
      { name: 'Aadhaar Card (linked with mobile)', whereToGet: 'Local Aadhaar center / Post Office', required: true },
      { name: 'Bank Passbook (Active Savings Account)', whereToGet: 'Nearest bank branch', required: true },
      { name: 'Ration Card (for family verification)', whereToGet: 'Food & Civil Supplies office / CSC', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Visit nearest Common Service Centre (CSC)',
        detail: 'Biometric Aadhaar authentication is mandatory for PM Vishwakarma registration.',
        offlineOption: 'Every Gram Panchayat has a designated CSC VLE who files this registration free or at nominal govt fee.',
      },
      {
        step: 2,
        title: 'Gram Panchayat Verification',
        detail: 'Your village Sarpanch / Gram Panchayat verifies that you practice the trade.',
        offlineOption: 'Follow up at the Panchayat Bhavan after receiving your registration SMS.',
      },
      {
        step: 3,
        title: 'Complete 5-Day Basic Training & Receive Toolkit',
        detail: 'Attend training (with ₹500/day stipend) to unlock the ₹15,000 toolkit e-voucher and ₹1 Lakh first loan tranche.',
        offlineOption: 'Training is conducted at district ITI or local skill centers.',
      },
    ],
    officialPortal: 'https://pmvishwakarma.gov.in',
    helpline: '1800-267-7777',
    estimatedTime: '20 – 35 days',
  },
  {
    id: 'pmegp',
    name: 'Prime Minister’s Employment Generation Programme (PMEGP)',
    hindiName: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)',
    ministry: 'Ministry of MSME (KVIC)',
    sector: 'enterprise',
    sectorLabel: 'Business & Loans',
    benefitHeadline: '15% to 35% Government Subsidy on New Micro-Enterprises',
    benefitHindi: 'नए उद्योग शुरू करने पर 15% से 35% तक सरकारी सब्सिडी',
    plainSummary:
      'Credit-linked subsidy program helping rural and urban entrepreneurs set up new manufacturing or service businesses. Rural SC/ST, women, and OBC applicants receive up to 35% non-refundable margin money subsidy.',
    easyReadSummary:
      'The government pays up to 35% of your new small business setup cost as a subsidy, so you have to repay much less to the bank.',
    hindiSummary:
      'नया छोटा कारखाना या सेवा व्यवसाय शुरू करने पर ग्रामीण व आरक्षित वर्ग/महिलाओं को कुल लागत का 35% तक सरकारी अनुदान (सब्सिडी) मिलता है।',
    targetGroups: ['Rural Youth', 'Women Entrepreneurs', 'SC/ST/OBC Founders', 'First-Time Manufacturers'],
    eligibilityRules: [
      'Applicant must be 18 years or older.',
      'For projects above ₹10 Lakh (manufacturing) or ₹5 Lakh (service), minimum Class 8 pass is required.',
      'Only for brand-new micro-enterprise projects (not existing businesses).',
    ],
    incomeLimitNote: 'No income cap; higher 35% subsidy applies in rural areas for special categories.',
    ageRange: '18+ years',
    documents: [
      { name: 'Aadhaar Card & PAN Card', whereToGet: 'Aadhaar Kendra / CSC', required: true },
      { name: 'Project Report (DPR)', whereToGet: 'District Industries Centre (DIC) or KVIC provides free sample templates', required: true },
      { name: 'Class 8 / Educational Certificate (if >₹5L/10L)', whereToGet: 'School or DigiLocker', required: false },
      { name: 'Caste / Special Category Certificate (if applicable)', whereToGet: 'Tehsildar / e-District CSC', required: false },
      { name: 'Rural Area Certificate', whereToGet: 'Gram Panchayat / Block office', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Register on KVIC PMEGP Portal',
        detail: 'Fill the online applicant form at kviconline.gov.in/pmegpeportal and upload your project summary.',
        offlineOption: 'Visit your District Industries Centre (DIC) or nearest CSC for assisted filing.',
      },
      {
        step: 2,
        title: 'Attend District Task Force Interview',
        detail: 'Present your basic business idea and local demand to the district screening panel.',
        offlineOption: 'Held monthly at the District Collectorate / DIC office.',
      },
      {
        step: 3,
        title: 'Bank Sanction & EDP Training',
        detail: 'Once the bank approves the loan, complete mandatory Entrepreneurship Development Training to release the 25%–35% subsidy.',
        offlineOption: 'Training can be done offline at RSETI (Rural Self Employment Training Institute).',
      },
    ],
    officialPortal: 'https://www.kviconline.gov.in/pmegpeportal',
    helpline: '1800-3000-0034',
    estimatedTime: '45 – 60 days',
  },
  {
    id: 'lakhpati-didi',
    name: 'Lakhpati Didi / DAY-NRLM SHG Enterprise Support',
    hindiName: 'लखपति दीदी / दीनदयाल अंत्योदय योजना',
    ministry: 'Ministry of Rural Development',
    sector: 'women',
    sectorLabel: 'Women & SHG',
    benefitHeadline: 'Interest-Subsidized Loans up to ₹5,00,000 + Livelihood Training',
    benefitHindi: 'महिला स्व-सहायता समूहों को कम ब्याज ऋण और प्रशिक्षण',
    plainSummary:
      'Empowers rural women who are members of Self-Help Groups (SHGs) with revolving funds, community enterprise loans, digital bookkeeping training, and market linkages to reach ₹1 Lakh+ annual household income.',
    easyReadSummary:
      'Rural women in Self-Help Groups get low-interest loans, business training, and help selling products like dairy, tailoring, or handicrafts.',
    hindiSummary:
      'ग्रामीण महिला स्व-सहायता समूह (SHG) की सदस्यों को कम ब्याज पर कार्यशील पूंजी, कौशल प्रशिक्षण और उत्पादों की बिक्री में सहायता मिलती है।',
    targetGroups: ['Rural Women', 'Self-Help Group Members', 'Homemakers Starting Micro-Trades'],
    eligibilityRules: [
      'Applicant must be a woman residing in a rural area and part of an active DAY-NRLM Self-Help Group (SHG).',
      'SHG should maintain regular savings and internal meeting records (Panchsutra).',
    ],
    incomeLimitNote: 'Designed for rural economically weaker & low-income households.',
    ageRange: '18 – 60 years',
    documents: [
      { name: 'Aadhaar Card', whereToGet: 'Aadhaar center / CSC', required: true },
      { name: 'SHG Membership ID / Group Resolution Copy', whereToGet: 'Your village SHG President or CRP (Community Resource Person)', required: true },
      { name: 'Personal & SHG Bank Passbook', whereToGet: 'Linked rural bank branch', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Join or verify your village Self-Help Group',
        detail: 'Connect with your Block Mission Management Unit (BMMU) or Sakhi / CRP in the village.',
        offlineOption: 'Ask at your Gram Panchayat office for the local NRLM Didi / Block Coordinator.',
      },
      {
        step: 2,
        title: 'Submit Micro-Credit Plan (MCP) in group meeting',
        detail: 'State the livelihood activity (e.g., goat rearing, spice packing, tailoring) in your SHG resolution.',
        offlineOption: 'Community Resource Person records this in the group register.',
      },
      {
        step: 3,
        title: 'Receive funds via Bank Linkage / Village Organization',
        detail: 'Loan and interest subvention are transferred directly to the SHG/member account.',
        offlineOption: 'Bank Sakhi helps withdraw and track repayments at the village level.',
      },
    ],
    officialPortal: 'https://aajeevika.gov.in',
    helpline: '1800-180-5999',
    estimatedTime: '15 – 30 days',
  },
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    hindiName: 'पीएम-किसान सम्मान निधि योजना',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    sector: 'agriculture',
    sectorLabel: 'Farming & Crops',
    benefitHeadline: '₹6,000 Annual Direct Income Support (₹2,000 Every 4 Months)',
    benefitHindi: 'प्रति वर्ष ₹6,000 सीधे किसान के बैंक खाते में',
    plainSummary:
      'Provides ₹6,000 per year directly into the bank accounts of landholding farmer families in three equal ₹2,000 installments to support seed, fertilizer, and farming input needs.',
    easyReadSummary:
      'Farmers who own agricultural land receive ₹2,000 directly in their bank account three times a year (total ₹6,000 per year).',
    hindiSummary:
      'खेती की जमीन रखने वाले किसान परिवारों को बीज, खाद और कृषि जरूरतों के लिए हर 4 महीने में ₹2,000 (सालाना ₹6,000) सीधे बैंक खाते में मिलते हैं।',
    targetGroups: ['Small & Marginal Farmers', 'Landholding Agricultural Families'],
    eligibilityRules: [
      'Must be a landholding farmer family with cultivable land recorded in state land records.',
      'Mandatory e-KYC and Aadhaar-seeded bank account required.',
      'Institutional landholders, taxpayers, and high-pensioners are excluded.',
    ],
    incomeLimitNote: 'Excludes income-tax payers and professionals.',
    ageRange: '18+ years',
    documents: [
      { name: 'Aadhaar Card (with active mobile number)', whereToGet: 'Aadhaar center / Post Office', required: true },
      { name: 'Land Ownership Papers (Khatauni / RoR)', whereToGet: 'Village Patwari / Lekhpal or State Bhulekh portal', required: true },
      { name: 'Aadhaar-Seeded Bank Account', whereToGet: 'Request NPCI/DBT seeding at your bank branch', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Complete Farmer Registration & e-KYC',
        detail: 'Visit pmkisan.gov.in and select "New Farmer Registration" using your Aadhaar number.',
        offlineOption: 'Visit your local CSC or village Patwari / Krishi Vigyan Kendra to register with fingerprint e-KYC.',
      },
      {
        step: 2,
        title: 'Land Record Verification by State Nodal Officer',
        detail: 'Upload or submit your Khatauni copy so the district revenue office confirms land ownership.',
        offlineOption: 'Block Agriculture Officer handles offline verification.',
      },
      {
        step: 3,
        title: 'Verify DBT Bank Seeding',
        detail: 'Ensure your bank account has Direct Benefit Transfer (NPCI mapper) enabled so installments do not fail.',
        offlineOption: 'Ask your bank teller or Post Office India Post Payments Bank (IPPB) for DBT activation.',
      },
    ],
    officialPortal: 'https://pmkisan.gov.in',
    helpline: '155261',
    estimatedTime: '20 – 40 days',
  },
  {
    id: 'pm-kusum',
    name: 'PM-KUSUM (Solar Agricultural Pump Subsidy)',
    hindiName: 'पीएम-कुसुम सोलर पंप योजना',
    ministry: 'Ministry of New & Renewable Energy',
    sector: 'agriculture',
    sectorLabel: 'Farming & Crops',
    benefitHeadline: 'Up to 60% Government Subsidy on Standalone Solar Pumps',
    benefitHindi: 'सोलर कृषि पंप लगाने पर 60% तक सरकारी अनुदान',
    plainSummary:
      'Helps farmers install 2 HP to 7.5 HP solar-powered irrigation pumps with 30% Central subsidy, 30% State subsidy, and up to 30% bank loan—eliminating diesel costs and daytime power outages.',
    easyReadSummary:
      'You can install a solar water pump on your farm. The government pays 60% of the cost so you save money on diesel and electricity.',
    hindiSummary:
      'किसानों को खेत में सोलर सिंचाई पंप लगाने पर 60% तक सरकारी सब्सिडी और 30% बैंक ऋण की सुविधा मिलती है, जिससे डीजल और बिजली का खर्च बचता है।',
    targetGroups: ['Farmers', 'Farmer Producer Organizations (FPOs)', 'Rural Water User Groups'],
    eligibilityRules: [
      'Individual farmers, groups of farmers, or panchayats with agricultural land and water source.',
      'Priority given to small and marginal farmers using micro-irrigation.',
    ],
    incomeLimitNote: 'Open to eligible landholding farmers across notified state portals.',
    ageRange: '18+ years',
    documents: [
      { name: 'Aadhaar Card', whereToGet: 'Aadhaar Kendra', required: true },
      { name: 'Land Record (Khasra / Khatauni)', whereToGet: 'Patwari / State land portal', required: true },
      { name: 'Bank Passbook & Passport Photo', whereToGet: 'Your local bank branch', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Apply on your State Agriculture / Solar Portal',
        detail: 'Select pump capacity (3 HP / 5 HP / 7.5 HP) through the official state PM-KUSUM portal.',
        offlineOption: 'Visit your District Agriculture Office or nearest CSC when state slots open.',
      },
      {
        step: 2,
        title: 'Deposit 10% Farmer Share upon Selection',
        detail: 'After lottery/selection approval, deposit your 10%–40% share (depending on loan usage) to the empaneled vendor.',
        offlineOption: 'Bank branch assists with the 30% agricultural loan component.',
      },
      {
        step: 3,
        title: 'Vendor Installation & Joint Inspection',
        detail: 'Empaneled solar company installs the pump and panels on your field within 60–90 days.',
        offlineOption: 'District officer verifies installation on-site.',
      },
    ],
    officialPortal: 'https://pmkusum.mnre.gov.in',
    helpline: '1800-180-3333',
    estimatedTime: '45 – 75 days',
  },
  {
    id: 'pm-svanidhi',
    name: 'PM SVANidhi (Street Vendor Working Capital Loan)',
    hindiName: 'पीएम स्वनिधि योजना',
    ministry: 'Ministry of Housing & Urban Affairs',
    sector: 'enterprise',
    sectorLabel: 'Business & Loans',
    benefitHeadline: '₹10,000 → ₹20,000 → ₹50,000 Working Capital + 7% Interest Subsidy',
    benefitHindi: 'रेहड़ी-पटरी वालों को ₹10,000 से ₹50,000 कार्यशील पूंजी ऋण',
    plainSummary:
      'Provides collateral-free working capital loans starting at ₹10,000 (upgradable to ₹20,000 and ₹50,000 on timely repayment) to street vendors, hawkers, and peri-urban stall owners, plus ₹1,200/year cashback on UPI payments.',
    easyReadSummary:
      'Street vendors, vegetable sellers, and tea stall owners can borrow ₹10,000 without collateral, and get extra cashback for using UPI QR codes.',
    hindiSummary:
      'सब्जी विक्रेता, ठेले-खोमचे और छोटे स्टॉल संचालकों को बिना गारंटी ₹10,000 (समय पर चुकाने पर ₹20,000 व ₹50,000) का ऋण और UPI उपयोग पर कैशबैक मिलता है।',
    targetGroups: ['Street Vendors', 'Vegetable & Fruit Hawkers', 'Small Stall Owners'],
    eligibilityRules: [
      'Vendors operating in urban or peri-urban local body areas.',
      'Hold Certificate of Vending / ID Card or Letter of Recommendation (LoR) from the Municipality/Town Vending Committee.',
    ],
    incomeLimitNote: 'Targeted at micro-scale street vendors and daily hawkers.',
    ageRange: '18+ years',
    documents: [
      { name: 'Aadhaar Card (with linked mobile)', whereToGet: 'Aadhaar Kendra', required: true },
      { name: 'Vending Certificate / LoR from ULB', whereToGet: 'Local Municipal Office or CSC LoR module', required: true },
      { name: 'Savings Bank Account & UPI QR', whereToGet: 'Any nationalized bank or Paytm/PhonePe/BHIM', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Obtain Letter of Recommendation (if no Vendor ID)',
        detail: 'If you do not have a Vending Certificate, apply for a Letter of Recommendation on pmsvanidhi.mohua.gov.in.',
        offlineOption: 'Visit your local Municipal Council / Nagar Panchayat helpdesk or CSC.',
      },
      {
        step: 2,
        title: 'Submit ₹10,000 Loan Application',
        detail: 'Log in via mobile OTP, upload Aadhaar and Vending ID/LoR, and pick your preferred bank or microfinance lender.',
        offlineOption: 'CSC operators file the entire form at minimal govt-prescribed cost.',
      },
      {
        step: 3,
        title: 'Link UPI QR for Cashback & Higher Tiers',
        detail: 'Repay in 12 easy monthly installments and use digital QR payments to unlock ₹20,000 and ₹50,000 loans.',
        offlineOption: 'Bank correspondent collects or auto-debits monthly EMIs.',
      },
    ],
    officialPortal: 'https://pmsvanidhi.mohua.gov.in',
    helpline: '1800-11-1979',
    estimatedTime: '10 – 20 days',
  },
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat — PM Jan Arogya Yojana (PM-JAY)',
    hindiName: 'आयुष्मान भारत — प्रधानमंत्री जन आरोग्य योजना',
    ministry: 'Ministry of Health & Family Welfare',
    sector: 'housing_health',
    sectorLabel: 'Housing & Health',
    benefitHeadline: '₹5,00,000 Annual Free Cashless Hospital Treatment Per Family',
    benefitHindi: 'प्रति परिवार ₹5,00,000 तक सालाना मुफ्त अस्पताल इलाज',
    plainSummary:
      'Covers hospitalization expenses up to ₹5 Lakh per family every year across thousands of government and empaneled private hospitals—covering surgeries, medicines, diagnostics, and senior citizens aged 70+.',
    easyReadSummary:
      'Your family gets free hospital treatment up to ₹5 Lakh every year using an Ayushman Card. You do not have to pay cash at listed hospitals.',
    hindiSummary:
      'आयुष्मान कार्ड के जरिए सूचीबद्ध सरकारी और निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख तक का इलाज, ऑपरेशन और जांच पूरी तरह मुफ्त होता है।',
    targetGroups: ['Economically Weaker Families', 'Rural Households', 'Senior Citizens 70+'],
    eligibilityRules: [
      'Families listed in SECC-2011 deprivation categories, active Ration Card holders in participating states, or senior citizens aged 70+ (irrespective of income).',
      'No cap on family size or age.',
    ],
    incomeLimitNote: 'Targeted at EWS/BPL/SECC households and all 70+ senior citizens.',
    ageRange: 'All ages (Special universal track for 70+)',
    documents: [
      { name: 'Aadhaar Card', whereToGet: 'Aadhaar center', required: true },
      { name: 'Ration Card / PMJAY Family ID', whereToGet: 'PDS Fair Price Shop / Food Department', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Check Your Family Name in Beneficiary List',
        detail: 'Visit beneficiary.nha.gov.in or the Ayushman App and enter your mobile number and Aadhaar/Ration Card.',
        offlineOption: 'Visit your village ASHA worker, Anganwadi, or nearest CSC to check your name for free.',
      },
      {
        step: 2,
        title: 'Complete e-KYC & Download Ayushman Card',
        detail: 'Verify with Aadhaar OTP or fingerprint to generate your family Ayushman e-Card immediately.',
        offlineOption: 'Ayushman Mitra at any government hospital issues the card free of charge.',
      },
      {
        step: 3,
        title: 'Use Cashless Care at Empaneled Hospitals',
        detail: 'Show your Ayushman Card and Aadhaar at the Ayushman Helpdesk inside any listed hospital before admission.',
        offlineOption: 'Dedicated Ayushman Mitra counters are available at district hospitals.',
      },
    ],
    officialPortal: 'https://beneficiary.nha.gov.in',
    helpline: '14555',
    estimatedTime: 'Instant – 3 days for card generation',
  },
  {
    id: 'pmay-gramin',
    name: 'PM Awas Yojana — Gramin (PMAY-G)',
    hindiName: 'प्रधानमंत्री आवास योजना — ग्रामीण',
    ministry: 'Ministry of Rural Development',
    sector: 'housing_health',
    sectorLabel: 'Housing & Health',
    benefitHeadline: '₹1,20,000 – ₹1,30,000 Direct Grant to Build a Pucca Home',
    benefitHindi: 'पक्का मकान बनाने के लिए ₹1,20,000 से ₹1,30,000 तक सीधी सहायता',
    plainSummary:
      'Provides financial assistance (₹1.20 Lakh in plain areas, ₹1.30 Lakh in hilly/difficult areas) in direct installments to homeless or kutcha-house rural families, plus 90–95 days of MGNREGA wage support and toilet convergence.',
    easyReadSummary:
      'Rural families without a solid brick house receive money directly in their bank account in steps to build a safe home with a toilet and kitchen.',
    hindiSummary:
      'बेघर या कच्चे मकान वाले ग्रामीण परिवारों को पक्का घर बनाने के लिए किश्तों में ₹1.20 लाख से ₹1.30 लाख और मनरेगा मजदूरी सहायता मिलती है।',
    targetGroups: ['Rural Homeless Families', 'Kutcha House Residents', 'Economically Weaker Sections'],
    eligibilityRules: [
      'Must be a rural family living in a 0, 1, or 2-room kutcha wall/roof dwelling as verified by Gram Sabha / Awaas+ survey.',
      'Family must not already own a pucca house or have a salaried government employee.',
    ],
    incomeLimitNote: 'Prioritizes lowest-income rural households verified by Gram Sabha.',
    ageRange: '18+ years (Head of household)',
    documents: [
      { name: 'Aadhaar Card', whereToGet: 'Aadhaar center', required: true },
      { name: 'MGNREGA Job Card', whereToGet: 'Gram Panchayat Secretary / Rozgar Sevak', required: true },
      { name: 'Bank Account Details (Aadhaar-linked)', whereToGet: 'Local bank branch / Post Office', required: true },
      { name: 'Swachh Bharat Mission (SBM) Number', whereToGet: 'Gram Panchayat', required: false },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Confirm Eligibility in Gram Sabha / Awaas+ List',
        detail: 'Check your name in the PMAY-G beneficiary list at pmayg.nic.in using your state, district, and block.',
        offlineOption: 'Contact your Gram Panchayat Secretary / Gram Rozgar Sevak to verify or request Awaas+ survey inclusion.',
      },
      {
        step: 2,
        title: 'Geo-Tagging of Existing Plot / Kutcha Dwelling',
        detail: 'Panchayat official photographs your plot using the AwaasApp to sanction the first installment.',
        offlineOption: 'Block Development Office (BDO) coordinates the inspection.',
      },
      {
        step: 3,
        title: 'Receive 3 Construction-Linked Installments',
        detail: 'Funds arrive directly in your bank account at plinth, lintel, and roof completion stages.',
        offlineOption: 'Each stage is verified in-person by the Panchayat/Block junior engineer.',
      },
    ],
    officialPortal: 'https://pmayg.nic.in',
    helpline: '1800-11-6446',
    estimatedTime: '30 – 90 days (subject to Gram Sabha cycle)',
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    hindiName: 'प्रधानमंत्री फसल बीमा योजना',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    sector: 'agriculture',
    sectorLabel: 'Farming & Crops',
    benefitHeadline: 'Full Crop Loss Insurance at Just 1.5% – 2% Farmer Premium',
    benefitHindi: 'मात्र 1.5% – 2% प्रीमियम पर पूरी फसल का नुकसान बीमा',
    plainSummary:
      'Protects farmers against crop failure from drought, flood, hailstorm, unseasonal rain, or pests. Farmers pay only 2% for Kharif and 1.5% for Rabi crops while the government subsidizes the rest.',
    easyReadSummary:
      'If bad weather, flood, or pests damage your crop, insurance pays for your loss. You pay only a very small fee (1.5% to 2%).',
    hindiSummary:
      'सूखा, बाढ़, ओलावृष्टि या कीट से फसल खराब होने पर किसानों को पूरा बीमा मुआवजा मिलता है; किसान को केवल 1.5% से 2% प्रीमियम देना होता है।',
    targetGroups: ['All Farmers', 'Tenant & Sharecropper Farmers', 'KCC Loan Holders'],
    eligibilityRules: [
      'Open to all farmers (including sharecroppers and tenant farmers) growing notified crops in notified areas.',
      'Must enroll before the seasonal Kharif or Rabi cutoff date.',
    ],
    incomeLimitNote: 'No income cap; uniform low farmer premium across India.',
    ageRange: '18+ years',
    documents: [
      { name: 'Aadhaar Card', whereToGet: 'Aadhaar center', required: true },
      { name: 'Land Record or Tenancy Agreement', whereToGet: 'Patwari / Landowner signed lease', required: true },
      { name: 'Sowing Certificate', whereToGet: 'Gram Panchayat / Patwari / Agriculture Officer', required: true },
      { name: 'Bank Passbook', whereToGet: 'Bank branch', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Enroll Before Seasonal Cutoff Date',
        detail: 'Apply at pmfby.gov.in under "Farmer Corner" by selecting your crop, village, and insured area.',
        offlineOption: 'Visit your nearest CSC, Cooperative Society, or Bank Branch with land papers and Aadhaar.',
      },
      {
        step: 2,
        title: 'Pay Nominal 1.5%–2% Premium & Save Receipt',
        detail: 'Keep your Policy Application Number safe on SMS or paper printout.',
        offlineOption: 'CSC gives a stamped policy acknowledgment slip.',
      },
      {
        step: 3,
        title: 'Report Crop Damage Within 72 Hours',
        detail: 'If calamity strikes, report immediately via the Crop Insurance App or helpline 14447 for claim settlement.',
        offlineOption: 'Inform your local Agriculture Officer or bank branch in writing within 72 hours.',
      },
    ],
    officialPortal: 'https://pmfby.gov.in',
    helpline: '14447',
    estimatedTime: 'Policy instant; claims 30 – 45 days post-assessment',
  },
  {
    id: 'stand-up-india',
    name: 'Stand-Up India Scheme',
    hindiName: 'स्टैंड-अप इंडिया योजना',
    ministry: 'Ministry of Finance',
    sector: 'women',
    sectorLabel: 'Women & SHG',
    benefitHeadline: '₹10,00,000 to ₹1,00,00,000 Bank Loan for Women & SC/ST Founders',
    benefitHindi: 'महिला व SC/ST उद्यमियों को ₹10 लाख से ₹1 करोड़ तक ऋण',
    plainSummary:
      'Facilitates composite bank loans between ₹10 Lakh and ₹1 Crore from every scheduled commercial bank branch to at least one SC/ST and one woman borrower for setting up a new enterprise in manufacturing, services, agri-allied, or trading.',
    easyReadSummary:
      'Women and SC/ST entrepreneurs starting a larger first-time business (like a mill, cold storage, or workshop) can get a bank loan of ₹10 Lakh or more.',
    hindiSummary:
      'महिलाओं और अनुसूचित जाति/जनजाति (SC/ST) के पहली बार व्यवसाय शुरू करने वाले उद्यमियों को ₹10 लाख से ₹1 करोड़ तक बैंक ऋण मिलता है।',
    targetGroups: ['Women Entrepreneurs', 'SC/ST Entrepreneurs', 'Agri-Allied Founders'],
    eligibilityRules: [
      'Must be an SC/ST or Woman entrepreneur aged 18 years or above.',
      'Only for greenfield (first-time) enterprises; borrower must not be in default to any bank.',
    ],
    incomeLimitNote: 'Requires 10% borrower margin (can be converged with state/central subsidies).',
    ageRange: '18+ years',
    documents: [
      { name: 'Aadhaar, PAN & Address Proof', whereToGet: 'CSC / Govt portals', required: true },
      { name: 'Detailed Project Report (DPR)', whereToGet: 'DIC / Lead District Manager (LDM) handholding cell', required: true },
      { name: 'Caste Certificate (for SC/ST applicants)', whereToGet: 'Tehsildar / e-District', required: false },
      { name: 'Premises Rent Agreement or Ownership Proof', whereToGet: 'Local notary / Revenue office', required: true },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Register on Stand-Up Mitra / JanSamarth Portal',
        detail: 'Fill the basic eligibility profile on standupmitra.in to get matched with a handholding agency (DIC / SIDBI).',
        offlineOption: 'Visit the Lead District Manager (LDM) office or nearest commercial bank branch.',
      },
      {
        step: 2,
        title: 'Prepare DPR with Handholding Support',
        detail: 'Use free handholding mentors listed on the portal to finalize project costs and machinery quotes.',
        offlineOption: 'District Industries Centre provides free DPR counseling.',
      },
      {
        step: 3,
        title: 'Bank Appraisal & Credit Guarantee Coverage',
        detail: 'Eligible loans are backed by the Credit Guarantee Fund for Stand-Up India (CGFSUI) so third-party collateral is reduced.',
        offlineOption: 'Follow up directly with the Branch Manager.',
      },
    ],
    officialPortal: 'https://www.standupmitra.in',
    helpline: '1800-180-1111',
    estimatedTime: '30 – 45 days',
  },
  {
    id: 'pmkvy',
    name: 'PM Kaushal Vikas Yojana (PMKVY 4.0)',
    hindiName: 'प्रधानमंत्री कौशल विकास योजना (PMKVY)',
    ministry: 'Ministry of Skill Development & Entrepreneurship',
    sector: 'skills',
    sectorLabel: 'Youth & Skills',
    benefitHeadline: '100% Free Certified Skill Training + Job Placement Support',
    benefitHindi: '100% मुफ्त कौशल प्रशिक्षण, प्रमाणपत्र और रोजगार सहायता',
    plainSummary:
      'Equips youth, school dropouts, and informal workers with free short-term industry-recognized training (solar technician, tailoring, healthcare assistant, electrician, computer data entry) plus official certification and placement melas.',
    easyReadSummary:
      'Young people and workers can learn a practical job skill for free, earn a government certificate, and get help finding a job or starting work.',
    hindiSummary:
      'युवाओं और कामगारों को सिलाई, इलेक्ट्रिशियन, सोलर टेक्नीशियन, कंप्यूटर व स्वास्थ्य सहायक जैसे रोजगारपरक कोर्स मुफ्त कराए जाते हैं और प्रमाणपत्र मिलता है।',
    targetGroups: ['Unemployed Youth', 'School/College Dropouts', 'Informal Workers Seeking Certification'],
    eligibilityRules: [
      'Any Indian citizen aged 15–45 years seeking skill training or Recognition of Prior Learning (RPL).',
      'Valid Aadhaar and bank account required for enrollment.',
    ],
    incomeLimitNote: 'Completely free training with zero tuition fee.',
    ageRange: '15 – 45 years',
    documents: [
      { name: 'Aadhaar Card', whereToGet: 'Aadhaar center', required: true },
      { name: 'Bank Account Passbook', whereToGet: 'Any bank branch', required: true },
      { name: 'Last School Marksheet (if available)', whereToGet: 'School / DigiLocker', required: false },
    ],
    applicationSteps: [
      {
        step: 1,
        title: 'Find Nearest Skill India Training Centre',
        detail: 'Search by PIN code and preferred trade on skillindiadigital.gov.in.',
        offlineOption: 'Visit your district Rozgar Karyalaya (Employment Exchange) or nearby ITI.',
      },
      {
        step: 2,
        title: 'Complete Aadhaar Enrollment & Batch Selection',
        detail: 'Submit your Aadhaar details at the chosen training partner center to join the upcoming batch.',
        offlineOption: 'Center counselor completes enrollment in person.',
      },
      {
        step: 3,
        title: 'Pass Assessment & Attend Rozgar Mela',
        detail: 'Receive your Skill India certificate and access employer placement drives or MUDRA entrepreneurship linkage.',
        offlineOption: 'District Skill Committee organizes local job fairs.',
      },
    ],
    officialPortal: 'https://www.skillindiadigital.gov.in',
    helpline: '88000-55555',
    estimatedTime: 'Training duration 2 – 4 months; enrollment within 7 days',
  },
];
