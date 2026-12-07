import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PORTFOLIO_ITEMS, PortfolioItem, buildWhatsAppLink } from '../data/deventsData';

const CATEGORIES = [
  'All',
  'Weddings & Décor',
  'Fireworks & SFX',
  'Catering & Hospitality',
  'Birthdays & Galas',
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

interface PortfolioSectionProps {
  onSelectServiceQuote: (serviceName: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectServiceQuote,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section
      id="portfolio"
      className="bg-[#050505] text-[#FAF6EE] py-20 sm:py-28 border-t border-white/10"
    >
      {/* Continuous Casa Momo-style Editorial Marquee Strip */}
      <div className="overflow-hidden border-y border-white/10 bg-[#131415] py-3.5 mb-16 sm:mb-20">
        <div className="animate-devents-marquee flex items-center gap-10 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#FAF6EE]/80">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 shrink-0">
              <span>Wedding Planning</span>
              <span className="text-[#FFD700]">·</span>
              <span>Bespoke Floral Décor</span>
              <span className="text-[#C4B5FD]">·</span>
              <span>Cold Pyro &amp; SFX</span>
              <span className="text-[#FFD700]">·</span>
              <span>Aerial Fireworks</span>
              <span className="text-[#C4B5FD]">·</span>
              <span>Royal Catering &amp; Hospitality</span>
              <span className="text-[#FFD700]">·</span>
              <span>Milestone Birthdays</span>
              <span className="text-[#C4B5FD]">·</span>
              <span>Corporate Galas</span>
              <span className="text-[#FFD700]">·</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#FFD700] mb-3">
              Signature Productions
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#FAF6EE] leading-[1.08] text-balance max-w-2xl">
              Crafted spaces &amp; unforgettable nights across every milestone.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by celebration type"
            className="flex flex-wrap items-center gap-1.5 bg-[#131415] p-1.5 rounded-[2px] border border-white/10"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFD700] text-[#050505]'
                      : 'text-[#FAF6EE]/75 hover:text-[#FAF6EE] hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Casa Momo-inspired Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredItems.map((item, idx) => {
            const isHeroSpan = activeFilter === 'All' && idx === 0;
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col ${
                  isHeroSpan ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${item.title} in full screen`}
                  className={`relative w-full overflow-hidden rounded-[2px] bg-[#131415] border border-white/10 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                    isHeroSpan ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium tracking-wider uppercase text-[#FFD700]">
                      {item.code} · {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FAF6EE]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {/* Unboxed clean typographic metadata below frame (zero-pill rule) */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/10 pb-5">
                  <div className="space-y-1.5 max-w-xl">
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#FAF6EE] group-hover:text-[#FFD700] transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#FAF6EE]/65 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#FAF6EE]/60 whitespace-nowrap shrink-0 tabular-nums pt-1 sm:pt-0">
                    <span>{item.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C4B5FD]">{item.guestScale}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Gallery Conversion Strip */}
        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-[2px] border border-white/10 bg-[#131415] px-6 py-5">
          <div>
            <p className="text-base font-medium text-[#FAF6EE]">
              Every celebration is bespoke — no rigid templates or fixed packages.
            </p>
            <p className="text-sm text-[#FAF6EE]/65 mt-0.5">
              Share your venue, guest count, and vision for a tailored proposal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectServiceQuote('Wedding Planning & Décor')}
            className="inline-flex items-center gap-2 rounded-[2px] bg-[#FFD700] px-5 py-3 text-xs font-semibold text-[#050505] hover:bg-[#F5C518] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get a Custom Quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative w-full max-w-5xl bg-[#131415] border border-white/15 rounded-[2px] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <span className="text-xs font-medium tracking-wider uppercase text-[#FFD700]">
                  {activeLightboxItem.code} · {activeLightboxItem.category} ·{' '}
                  {activeLightboxItem.location}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] text-[#FAF6EE]/80 hover:text-[#FFD700] hover:bg-white/5 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] bg-[#050505]">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + filteredItems.length) %
                              filteredItems.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] bg-[#050505]/75 text-[#FAF6EE] border border-white/15 hover:border-[#FFD700] hover:text-[#FFD700] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % filteredItems.length
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] bg-[#050505]/75 text-[#FAF6EE] border border-white/15 hover:border-[#FFD700] hover:text-[#FFD700] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium text-[#FAF6EE]">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-sm text-[#FAF6EE]/70 mt-1 max-w-2xl">
                    {activeLightboxItem.summary}
                  </p>
                </div>
                <a
                  href={buildWhatsAppLink(
                    `Hello Devents, I saw "${activeLightboxItem.title}" in your portfolio and would love to get a custom quote.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#FFD700] px-5 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#F5C518] whitespace-nowrap shrink-0"
                >
                  <span>Quote Similar Setup</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
