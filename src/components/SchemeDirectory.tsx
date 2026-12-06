import { Search, ArrowUpRight } from 'lucide-react';
import {
  SECTOR_LABELS,
  WELFARE_SCHEMES,
  type LanguageMode,
  type SchemeSector,
  type WelfareScheme,
} from '../data/schemes';
import { getLocalizedScheme } from '../data/schemesLocalized';
import { UI_COPY } from '../data/uiCopy';

interface SchemeDirectoryProps {
  languageMode: LanguageMode;
  selectedSector: SchemeSector | 'all';
  onSelectSector: (sector: SchemeSector | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenScheme: (scheme: WelfareScheme) => void;
}

const SECTORS: Array<SchemeSector | 'all'> = [
  'all',
  'enterprise',
  'agriculture',
  'artisan',
  'women',
  'housing_health',
  'skills',
];

export function SchemeDirectory({
  languageMode,
  selectedSector,
  onSelectSector,
  searchQuery,
  onSearchChange,
  onOpenScheme,
}: SchemeDirectoryProps) {
  const copy = UI_COPY[languageMode];

  const filtered = WELFARE_SCHEMES.filter((scheme) => {
    const matchesSector = selectedSector === 'all' || scheme.sector === selectedSector;
    if (!matchesSector) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const loc = getLocalizedScheme(scheme, languageMode);
    return (
      scheme.name.toLowerCase().includes(q) ||
      scheme.hindiName.toLowerCase().includes(q) ||
      loc.name.toLowerCase().includes(q) ||
      loc.benefitHeadline.toLowerCase().includes(q) ||
      loc.summary.toLowerCase().includes(q) ||
      scheme.plainSummary.toLowerCase().includes(q) ||
      scheme.targetGroups.some((g) => g.toLowerCase().includes(q))
    );
  });

  return (
    <section
      id="scheme-directory"
      aria-labelledby="directory-heading"
      className="py-16 md:py-20 border-t border-slate-200 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700 mb-2">{copy.directorySectionTag}</p>
            <h2
              id="directory-heading"
              className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-2"
            >
              {copy.directoryTitle}
            </h2>
            <p className="text-base text-slate-600">{copy.directorySub}</p>
          </div>

          <div className="w-full md:w-80 shrink-0">
            <label htmlFor="scheme-search" className="sr-only">
              {copy.searchPlaceholder}
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="scheme-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Interactive Sector Filter Bar */}
        <div
          role="tablist"
          aria-label={copy.directoryTitle}
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8"
        >
          {SECTORS.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSector(sector)}
                className={`px-4 py-2.5 min-h-[40px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {SECTOR_LABELS[sector][languageMode]}
              </button>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filtered.length === 0 ? (
          <div className="p-10 rounded-xl border border-slate-200 bg-white text-center">
            <p className="text-base font-semibold text-slate-900 mb-1">
              {copy.noSearchMatchTitle}
            </p>
            <p className="text-sm text-slate-600 mb-4">{copy.noSearchMatchSub}</p>
            <button
              type="button"
              onClick={() => {
                onSelectSector('all');
                onSearchChange('');
              }}
              className="px-4 py-2.5 min-h-[44px] rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
            >
              {copy.resetFiltersBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((scheme) => {
              const loc = getLocalizedScheme(scheme, languageMode);

              return (
                <article
                  key={scheme.id}
                  className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
                >
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{loc.name}</h3>

                    {/* Unboxed Metadata with Typographic Separator */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span>{SECTOR_LABELS[scheme.sector][languageMode]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {loc.documents.length} {copy.docsCountSuffix}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{loc.estimatedTime}</span>
                    </div>

                    <p className="text-sm font-semibold text-blue-800 tabular-nums">
                      {loc.benefitHeadline}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed">{loc.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">{loc.ministry}</span>
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{copy.viewGuideBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
