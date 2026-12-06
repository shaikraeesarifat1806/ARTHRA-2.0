import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import {
  WELFARE_SCHEMES,
  type LanguageMode,
  type SchemeSector,
  type WelfareScheme,
} from './data/schemes';
import { DEFAULT_PROFILE, UI_COPY, type CitizenProfile } from './data/uiCopy';
import { ResilientImage } from './components/ResilientImage';
import { AudioReadButton } from './components/AudioReadButton';
import {
  EligibilityWizard,
  type RecommendationResult,
} from './components/EligibilityWizard';
import { SchemeDirectory } from './components/SchemeDirectory';
import { CitizenHelperSection } from './components/CitizenHelperSection';
import { SchemeDetailDrawer } from './components/SchemeDetailDrawer';

export default function App() {
  const [languageMode, setLanguageMode] = useState<LanguageMode>('en');
  const [profile, setProfile] = useState<CitizenProfile>(DEFAULT_PROFILE);
  const [recommendationResult, setRecommendationResult] =
    useState<RecommendationResult | null>(null);
  const [selectedSector, setSelectedSector] = useState<SchemeSector | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScheme, setActiveScheme] = useState<WelfareScheme | null>(null);

  const copy = UI_COPY[languageMode];

  // Sync <html lang="..."> so screen readers and fonts match the active single language
  useEffect(() => {
    const htmlLang = languageMode === 'hi' ? 'hi' : languageMode === 'te' ? 'te' : 'en';
    document.documentElement.lang = htmlLang;
  }, [languageMode]);

  const handleJumpToSector = (sector: SchemeSector) => {
    setSelectedSector(sector);
    setSearchQuery('');
    const el = document.getElementById('scheme-directory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pillars =
    languageMode === 'te'
      ? [
          {
            metric: '12',
            label: 'ప్రముఖ ప్రభుత్వ పథకాలు',
            detail: 'వ్యాపార రుణాలు, వ్యవసాయం, వృత్తిపనులు, ఇల్లు & ఆరోగ్యం',
          },
          {
            metric: '4',
            label: 'భాషలు & ఆడియో సహాయం',
            detail: 'ఇంగ్లీష్, సులభ ఇంగ్లీష్, హిందీ మరియు తెలుగులో వినండి',
          },
          {
            metric: '100%',
            label: 'పత్రాల మార్గదర్శనం',
            detail: 'లేని పత్రాలు ఎక్కడ, ఎలా పొందాలో స్పష్టమైన వివరాలు',
          },
          {
            metric: 'CSC',
            label: 'ఆన్‌లైన్ & స్థానిక సహాయం',
            detail: 'గ్రామ మీసేవ/CSC కేంద్రాలు మరియు బ్యాంకు శాఖ దశలు',
          },
        ]
      : languageMode === 'hi'
        ? [
            {
              metric: '12',
              label: 'प्रमुख सरकारी योजनाएं',
              detail: 'ऋण, कृषि, कारीगर, आवास व स्वास्थ्य कवर',
            },
            {
              metric: '4',
              label: 'भाषाएं और आवाज़ विकल्प',
              detail: 'अंग्रेजी, सरल अंग्रेजी, हिंदी और तेलुगु में सुनें',
            },
            {
              metric: '100%',
              label: 'दस्तावेज मार्गदर्शन',
              detail: 'जानें हर कागज कहां से और कैसे बनवाएं',
            },
            {
              metric: 'CSC',
              label: 'ऑफलाइन व ऑनलाइन मदद',
              detail: 'बिना स्मार्टफोन वाले नागरिकों के लिए भी मार्ग',
            },
          ]
        : languageMode === 'simple'
          ? [
              {
                metric: '12',
                label: 'Verified Help Schemes',
                detail: 'Loans, farming, tools, home, and health support',
              },
              {
                metric: '4',
                label: 'Languages & Voice',
                detail: 'English, Easy-Read, Hindi, and Telugu read aloud',
              },
              {
                metric: '100%',
                label: 'Paper Checklists',
                detail: 'See which papers you need and where to get them',
              },
              {
                metric: 'CSC',
                label: 'Online & Village Help',
                detail: 'Easy steps for portals and local CSC / bank branches',
              },
            ]
          : [
              {
                metric: '12',
                label: 'Verified Welfare Schemes',
                detail: 'Business loans, farming, craft, housing & health',
              },
              {
                metric: '4',
                label: 'Reading & Audio Modes',
                detail: 'English, Easy-Read, Hindi, and Telugu with read-aloud',
              },
              {
                metric: '100%',
                label: 'Document Guidance',
                detail: 'Checklists showing where to get missing papers',
              },
              {
                metric: 'CSC',
                label: 'Online & Local Help',
                detail: 'Village Common Service Centre & bank branch steps',
              },
            ];

  const citizenStories = [
    {
      title:
        languageMode === 'te'
          ? 'గ్రామీణ మహిళలు & సూక్ష్మ వ్యాపారాలు'
          : languageMode === 'hi'
            ? 'ग्रामीण महिला एवं सूक्ष्म उद्यम'
            : languageMode === 'simple'
              ? 'Women & Small Village Shops'
              : 'Rural Women & Micro-Enterprises',
      meta:
        languageMode === 'te'
          ? 'స్వయం సహాయక సంఘాలు · టైలరింగ్ & దుకాణాలు · ₹50,000 – ₹5,00,000'
          : languageMode === 'hi'
            ? 'स्व-सहायता समूह · सिलाई व किराना · ₹50,000 – ₹5,00,000'
            : 'Self-Help Groups · Tailoring & Shops · ₹50,000 – ₹5,00,000',
      description:
        languageMode === 'te'
          ? 'భూమి పూచీకత్తు లేకుండా ముద్రా రుణాలు మరియు లఖ్‌పతి దీదీ సంఘ రుణాలతో కుట్టు మిషన్లు లేదా దుకాణ సరుకు కొనుగోలు చేయండి.'
          : languageMode === 'hi'
            ? 'बिना जमीन गिरवी रखे मुद्रा लोन और लखपति दीदी योजना के जरिए मशीनरी और कार्यशील पूंजी पाएं।'
            : languageMode === 'simple'
              ? 'Get bank loans without land security to buy sewing machines or shop stock through MUDRA and Lakhpati Didi.'
              : 'Access collateral-free MUDRA loans and Lakhpati Didi group credit to purchase sewing machines or shop stock.',
      image: '/src/assets/images/sector_rural_enterprise_1796563820530.jpg',
      alt:
        languageMode === 'te'
          ? 'టైలరింగ్ వర్క్‌షాప్‌లో కుట్టు మిషన్ వద్ద పనిచేస్తున్న గ్రామీణ మహిళా వ్యాపారి'
          : languageMode === 'hi'
            ? 'सिलाई कार्यशाला में सिलाई मशीन पर काम करती ग्रामीण महिला उद्यमी'
            : 'Indian woman rural entrepreneur smiling at a sewing machine inside a sunlit tailoring workshop',
      sector: 'women' as SchemeSector,
      actionLabel:
        languageMode === 'te'
          ? 'మహిళా & వ్యాపార పథకాలు చూడండి'
          : languageMode === 'hi'
            ? 'महिला एवं व्यापार योजनाएं देखें'
            : languageMode === 'simple'
              ? 'See Women & Shop Schemes'
              : 'Explore Women & Enterprise Schemes',
    },
    {
      title:
        languageMode === 'te'
          ? 'చిన్న రైతులు & సౌర నీటిపారుదల సాయం'
          : languageMode === 'hi'
            ? 'छोटे किसान एवं सौर सिंचाई सहायता'
            : languageMode === 'simple'
              ? 'Small Farmers & Solar Water Pumps'
              : 'Smallholder Farmers & Solar Irrigation',
      meta:
        languageMode === 'te'
          ? 'రైతు కుటుంబాలు · ఏడాదికి ₹6,000 · 60% సోలార్ పంపు సబ్సిడీ'
          : languageMode === 'hi'
            ? 'कृषि परिवार · ₹6,000 वार्षिक सहायता · 60% सोलर पंप सब्सिडी'
            : 'Farmers · ₹6,000 Annual Support · Up to 60% Solar Pump Subsidy',
      description:
        languageMode === 'te'
          ? 'పీఎం-కిసాన్ నేరుగా డబ్బు సాయం, పీఎం-కుసుమ్ కింద 60% సోలార్ పంపు సబ్సిడీ మరియు తక్కువ ప్రీమియం పంట బీమా అర్హతను చూడండి.'
          : languageMode === 'hi'
            ? 'पीएम-किसान, पीएम-कुसुम सोलर पंप और कम प्रीमियम फसल बीमा की पात्रता एक जगह समझें।'
            : languageMode === 'simple'
              ? 'Check ₹6,000 yearly farm help, 60% discount on solar water pumps, and low-cost crop loss insurance.'
              : 'Check PM-KISAN direct transfers, 60% solar pump subsidies under PM-KUSUM, and 1.5%–2% crop loss insurance.',
      image: '/src/assets/images/sector_agriculture_1796563820621.jpg',
      alt:
        languageMode === 'te'
          ? 'వెనుక సోలార్ పంపుతో ఆకుపచ్చ పంట పొలంలో నిలబడి ఉన్న రైతు'
          : languageMode === 'hi'
            ? 'सोलर पंप के साथ हरे खेत में खड़े भारतीय किसान'
            : 'Indian farmer standing in a green vegetable field with a solar irrigation panel in the background',
      sector: 'agriculture' as SchemeSector,
      actionLabel:
        languageMode === 'te'
          ? 'రైతు పథకాలు చూడండి'
          : languageMode === 'hi'
            ? 'किसान योजनाएं देखें'
            : languageMode === 'simple'
              ? 'See Farming Schemes'
              : 'Explore Farming Schemes',
    },
    {
      title:
        languageMode === 'te'
          ? 'సంప్రదాయ చేతివృత్తిదారులు & కళాకారులు'
          : languageMode === 'hi'
            ? 'पारंपरिक कारीगर एवं शिल्पकार'
            : languageMode === 'simple'
              ? 'Potters, Tailors, Carpenters & Artisans'
              : 'Traditional Artisans & Craftspeople',
      meta:
        languageMode === 'te'
          ? '18 చేతివృత్తులు · ₹15,000 టూల్‌కిట్ · 5% వడ్డీ రుణం'
          : languageMode === 'hi'
            ? '18 पारंपरिक शिल्प · ₹15,000 टूलकिट · 5% ब्याज ऋण'
            : '18 Trades · ₹15,000 Toolkit Grant · 5% Interest Loan',
      description:
        languageMode === 'te'
          ? 'కుమ్మరి, వడ్రంగి, టైలర్ మరియు తాపీ మేస్త్రీలు పీఎం విశ్వకర్మ కింద ₹15,000 పనిముట్ల సాయం, శిక్షణ భత్యం మరియు 5% వడ్డీ రుణం పొందవచ్చు.'
          : languageMode === 'hi'
            ? 'कुम्हार, बढ़ई, दर्जी और राजमिस्त्री पीएम विश्वकर्मा के तहत टूलकिट, प्रशिक्षण भत्ता और सस्ता ऋण पा सकते हैं।'
            : languageMode === 'simple'
              ? 'Potters, carpenters, tailors, and masons get ₹15,000 for tools, paid training, and a low-interest 5% loan.'
              : 'Potters, carpenters, tailors, and masons can receive ₹15,000 toolkit e-vouchers, daily training stipends, and 5% loans.',
      image: '/src/assets/images/sector_craft_artisan_1796563821036.jpg',
      alt:
        languageMode === 'te'
          ? 'సారెపై మట్టి కుండ తయారు చేస్తున్న గ్రామీణ కుమ్మరి కళాకారుడు'
          : languageMode === 'hi'
            ? 'चाक पर मिट्टी के बर्तन बनाते हुए ग्रामीण कुम्हार कारीगर'
            : 'Indian rural potter shaping clay pottery on a traditional wheel in a sunlit brick workshop',
      sector: 'artisan' as SchemeSector,
      actionLabel:
        languageMode === 'te'
          ? 'చేతివృత్తి పథకాలు చూడండి'
          : languageMode === 'hi'
            ? 'कारीगर योजनाएं देखें'
            : languageMode === 'simple'
              ? 'See Artisan Schemes'
              : 'Explore Artisan Schemes',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa] text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {copy.brandTitle}
          </a>

          {/* Zone 2: 4 single-line navigation links */}
          <nav
            aria-label={copy.brandTitle}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#eligibility-check"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navFind}
            </a>
            <a
              href="#citizen-sectors"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navEligibility}
            </a>
            <a
              href="#scheme-directory"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navDirectory}
            </a>
            <a
              href="#ask-helper"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navHow}
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <a
              href="#eligibility-check"
              className="px-4 py-2.5 min-h-[40px] inline-flex items-center rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navCta}
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-white pb-14 pt-6 md:pt-8">
          <div className="max-w-6xl mx-auto px-6">
            {/* Workspace Accessibility & Language Bar (below header per Top Bar Contract) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.modeLabel}:</span>
                </span>
                <div
                  role="group"
                  aria-label={copy.modeLabel}
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100"
                >
                  {(
                    [
                      { id: 'en', label: 'English' },
                      { id: 'simple', label: 'Easy-Read' },
                      { id: 'hi', label: 'हिन्दी' },
                      { id: 'te', label: 'తెలుగు' },
                    ] as const
                  ).map((mode) => {
                    const active = languageMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setLanguageMode(mode.id)}
                        className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AudioReadButton
                text={`${copy.heroHeadline} ${copy.heroSub}`}
                languageMode={languageMode}
              />
            </div>

            {/* 2-Column Hero Split with items-stretch */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                <p className="text-sm font-semibold text-blue-700">{copy.heroTag}</p>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                  {copy.heroHeadline}
                </h1>
                <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {copy.heroSub}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#eligibility-check"
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{copy.heroPrimaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#scheme-directory"
                    className="inline-flex items-center px-5 py-3 min-h-[48px] rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copy.heroSecondaryCta}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ResilientImage
                  src="/src/assets/images/hero_citizen_csc_1796563820512.jpg"
                  alt={copy.heroImgAlt}
                  fallbackTitle={copy.heroImgFallback}
                  className="w-full h-72 sm:h-80 lg:h-full min-h-[320px] object-cover rounded-xl border border-slate-200"
                />
              </div>
            </div>

            {/* Full-width 4-Column Grounded Access Strip below Hero */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {item.metric}
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 01: Interactive 4-Step Eligibility Assessment */}
        <EligibilityWizard
          profile={profile}
          onChangeProfile={setProfile}
          languageMode={languageMode}
          onOpenScheme={(scheme) => setActiveScheme(scheme)}
          result={recommendationResult}
          onResult={setRecommendationResult}
        />

        {/* Section 02: Citizen Livelihood Sectors (Visual Editorial Rest Section) */}
        <section
          id="citizen-sectors"
          aria-labelledby="sectors-heading"
          className="py-16 md:py-20 border-t border-slate-200 bg-white"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-blue-700 mb-2">
                {copy.sectorsSectionTag}
              </p>
              <h2
                id="sectors-heading"
                className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-2"
              >
                {copy.sectorsTitle}
              </h2>
              <p className="text-base text-slate-600">{copy.sectorsSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {citizenStories.map((story) => (
                <article
                  key={story.sector}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <ResilientImage
                      src={story.image}
                      alt={story.alt}
                      fallbackTitle={story.title}
                      className="w-full aspect-4/3 object-cover border-b border-slate-200"
                    />
                    <div className="p-6 space-y-2.5">
                      <p className="text-xs text-slate-500 tabular-nums">{story.meta}</p>
                      <h3 className="text-lg font-bold text-slate-900">{story.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{story.description}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleJumpToSector(story.sector)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 min-h-[40px]"
                    >
                      <span>{story.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03: Searchable Official Welfare Scheme Directory */}
        <SchemeDirectory
          languageMode={languageMode}
          selectedSector={selectedSector}
          onSelectSector={setSelectedSector}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenScheme={(scheme) => setActiveScheme(scheme)}
        />

        {/* Section 04: General Plain-Language Scheme Helper */}
        <CitizenHelperSection languageMode={languageMode} profile={profile} />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-display text-base font-bold text-white">{copy.brandTitle}</p>
            <p className="text-xs text-slate-400 leading-relaxed">{copy.footerDisclaimer}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
            <a href="#eligibility-check" className="hover:text-white whitespace-nowrap">
              {copy.navFind}
            </a>
            <a href="#scheme-directory" className="hover:text-white whitespace-nowrap">
              {copy.navDirectory}
            </a>
            <a href="#ask-helper" className="hover:text-white whitespace-nowrap">
              {copy.navHow}
            </a>
            <button
              type="button"
              onClick={() => setActiveScheme(WELFARE_SCHEMES[0])}
              className="hover:text-white whitespace-nowrap"
            >
              {copy.footerQuickScheme}
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Scheme Detail, Document Checklist & AI Guide Drawer */}
      <SchemeDetailDrawer
        scheme={activeScheme}
        onClose={() => setActiveScheme(null)}
        languageMode={languageMode}
        profile={profile}
      />
    </div>
  );
}
