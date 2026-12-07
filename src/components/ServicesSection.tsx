import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { PHILOSOPHY_PILLARS, SERVICES } from '../data/deventsData';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceQuote,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<string>('01');

  return (
    <section
      id="services"
      className="bg-[#050505] text-[#FAF6EE] py-20 sm:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Casa Momo-inspired Stacked Monumental Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 sm:pb-24 border-b border-white/12"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C4B5FD] mb-4">
              Full-Spectrum Event Craft
            </p>
            <h2 className="font-sans font-semibold tracking-[-0.035em] leading-[0.94] text-[clamp(2.75rem,7vw,6.25rem)] text-[#FAF6EE]">
              Celebrate.
              <br />
              <span className="text-[#FFD700]">In Full</span>
              <br />
              <span className="font-serif italic font-normal text-[#C4B5FD]">
                Splendour.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-base sm:text-lg text-[#FAF6EE]/75 leading-relaxed">
              Every venue, guest list, and ritual carries its own rhythm. Rather than forcing rigid packages or flat price tiers, we design every wedding, firework display, birthday, and corporate gala around a tailored proposal.
            </p>
            <button
              type="button"
              onClick={() => onSelectServiceQuote('Complete Event Planning')}
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#FFD700] px-6 py-3.5 text-sm font-semibold text-[#050505] hover:bg-[#F5C518] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Get a Custom Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Numbered Interactive Services Index */}
        <div className="pt-14 sm:pt-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#FFD700]">
              01 — 09 · Disciplines We Deliver
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF6EE]/60">
              Select any discipline to explore scope or request a custom quote
            </p>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12">
            {SERVICES.map((service) => {
              const isOpen = expandedIndex === service.number;
              return (
                <div key={service.number} className="group">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedIndex(isOpen ? '' : service.number)
                    }
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-10 min-w-0">
                      <span className="text-xs sm:text-sm font-medium tabular-nums text-[#FFD700] shrink-0">
                        {service.number}
                      </span>
                      <span className="text-xl sm:text-3xl font-medium tracking-tight text-[#FAF6EE] group-hover:text-[#FFD700] transition-colors truncate">
                        {service.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-6 shrink-0">
                      <span className="hidden md:inline text-sm text-[#FAF6EE]/55">
                        {service.shortTag}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-[2px] border transition-colors ${
                          isOpen
                            ? 'border-[#FFD700] bg-[#FFD700] text-[#050505]'
                            : 'border-white/15 text-[#FAF6EE]/75 group-hover:border-[#FFD700]/60 group-hover:text-[#FFD700]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="pb-8 pl-9 sm:pl-16 pr-2 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
                    >
                      <div className="lg:col-span-8 space-y-4">
                        <p className="text-base text-[#FAF6EE]/80 leading-relaxed max-w-2xl">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#C4B5FD]">
                          {service.deliverables.map((deliv, i) => (
                            <React.Fragment key={deliv}>
                              <span>{deliv}</span>
                              {i < service.deliverables.length - 1 && (
                                <span aria-hidden="true" className="text-white/30">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-4 lg:justify-self-end">
                        <button
                          type="button"
                          onClick={() => onSelectServiceQuote(service.title)}
                          className="inline-flex items-center gap-2 rounded-[2px] border border-[#FFD700]/70 bg-[#5B21B6]/30 px-4 py-2.5 text-xs font-semibold text-[#FFD700] hover:bg-[#FFD700] hover:text-[#050505] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Get a Custom Quote for {service.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Casa Momo 3-Pillar Philosophy Grid */}
        <div className="mt-20 sm:mt-24 pt-14 border-t border-white/10">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C4B5FD] mb-8">
            Our Guiding Philosophy
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-white/15 pt-5"
              >
                <span className="text-xs font-medium tabular-nums text-[#FFD700]">
                  {pillar.index}
                </span>
                <h3 className="text-xl sm:text-2xl font-medium text-[#FAF6EE] mt-3 mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#FAF6EE]/70 leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
