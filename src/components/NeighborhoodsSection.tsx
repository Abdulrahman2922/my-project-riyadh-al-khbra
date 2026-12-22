import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import { LOCALIZED_NEIGHBORHOODS } from '../i18n/localizedContent';
import { LangCode, TranslationDict } from '../i18n/translations';

import { NeighborhoodItem } from '../types/content';

interface NeighborhoodsSectionProps {
  t: TranslationDict;
  lang: LangCode;
  items?: NeighborhoodItem[];
}

export function NeighborhoodsSection({ t, lang, items }: NeighborhoodsSectionProps) {
  const neighborhoods = items ?? LOCALIZED_NEIGHBORHOODS[lang];
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(neighborhoods[0]?.id || '');

  const filtered = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return neighborhoods;
    return neighborhoods.filter((n) => {
      if (n.name.toLowerCase().includes(clean)) return true;
      return n.aliases.some((alias) => alias.toLowerCase().includes(clean));
    });
  }, [query, neighborhoods]);

  const activeNeighborhood = useMemo(() => {
    const found = filtered.find((n) => n.id === selectedId);
    return found || filtered[0] || null;
  }, [filtered, selectedId]);

  const mapEmbedUrl = activeNeighborhood
    ? `https://maps.google.com/maps?q=${encodeURIComponent(activeNeighborhood.mapQuery)}&hl=${lang}&z=15&output=embed`
    : '';

  const mapExternalUrl = activeNeighborhood
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeNeighborhood.mapQuery)}`
    : '';

  return (
    <section
      id="neighborhoods"
      aria-labelledby="neighborhoods-heading"
      className="py-20 border-t border-[#DFDAD0] bg-[#FFFFFF]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#8A6035] mb-2">{t.neighborhoodsKicker}</p>
          <h2 id="neighborhoods-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-3">
            {t.neighborhoodsTitle}
          </h2>
          <p className="text-[15px] text-[#5C574F] leading-relaxed">{t.neighborhoodsSubtitle}</p>
        </div>

        {/* Search Input */}
        <div className="relative max-w-xl mb-6">
          <Search
            className="w-4 h-4 text-[#5C574F] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const next = e.target.value;
              setQuery(next);
              const clean = next.trim().toLowerCase();
              if (clean) {
                const match = neighborhoods.find(
                  (n) =>
                    n.name.toLowerCase().includes(clean) ||
                    n.aliases.some((alias) => alias.toLowerCase().includes(clean))
                );
                if (match) setSelectedId(match.id);
              }
            }}
            placeholder={t.neighborhoodsSearchPlaceholder}
            aria-label={t.neighborhoodsSearchPlaceholder}
            className="w-full ps-10 pe-4 py-3 text-sm bg-[#F8F7F4] border border-[#DFDAD0] rounded-lg text-[#1A1816] placeholder:text-[#5C574F]/75 focus:border-[#1B4332]"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="py-10 px-6 text-center border border-[#DFDAD0] rounded-lg bg-[#F8F7F4] text-sm text-[#5C574F]">
            {t.neighborhoodsNoMatch}
          </div>
        ) : (
          <div className="space-y-8">
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
              role="list"
              aria-label={t.neighborhoodsTitle}
            >
              {filtered.map((district) => {
                const isActive = activeNeighborhood?.id === district.id;
                return (
                  <button
                    key={district.id}
                    type="button"
                    onClick={() => setSelectedId(district.id)}
                    aria-pressed={isActive}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1B4332] border-[#1B4332] text-white'
                        : 'bg-[#F8F7F4] border-[#DFDAD0] text-[#1A1816] hover:bg-[#EFECE5]'
                    }`}
                  >
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#8A6035]'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{district.name}</span>
                  </button>
                );
              })}
            </div>

            {activeNeighborhood && (
              <div className="border border-[#DFDAD0] rounded-lg overflow-hidden bg-[#F8F7F4]">
                <div className="p-6 md:p-7 flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#DFDAD0] bg-[#FFFFFF]">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8A6035] mb-1.5">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.siteName}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1A1816] mb-2">
                      {activeNeighborhood.name}
                    </h3>
                    <p className="text-sm text-[#5C574F] leading-relaxed mb-2">
                      {activeNeighborhood.description}
                    </p>
                    <p className="text-xs font-medium text-[#1B4332]">
                      {activeNeighborhood.highlights}
                    </p>
                  </div>

                  <a
                    href={mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.neighborhoodsOpenMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="w-full h-[360px] md:h-[420px] bg-[#EFECE5]">
                  <iframe
                    key={mapEmbedUrl}
                    title={activeNeighborhood.name}
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
                <p className="px-6 py-3 text-xs text-[#5C574F] border-t border-[#DFDAD0]">
                  {t.neighborhoodsEmbedNote}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
