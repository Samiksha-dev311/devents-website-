import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { DeventsLogo } from './DeventsLogo';
import { BUSINESS_INFO, PORTFOLIO_ITEMS, buildWhatsAppLink } from '../data/deventsData';

interface AboutSectionProps {
  onQuoteClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onQuoteClick }) => {
  const aboutPhoto = PORTFOLIO_ITEMS[1]; // Royal Plum & Gold Floral Reception Stage

  return (
    <section
      id="about"
      className="bg-[#FAF6EE] text-[#050505] py-20 sm:py-32 border-t border-[#050505]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Portrait / Architectural Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative h-full min-h-[380px] sm:min-h-[480px] overflow-hidden rounded-[2px] border border-[#050505]/10 bg-[#131415]">
              <img
                src={aboutPhoto.image}
                alt={aboutPhoto.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/88 via-[#050505]/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-3 text-[#FAF6EE]">
                <DeventsLogo size="md" />
                <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#FFD700]">
                      Studio &amp; Production Base
                    </p>
                    <p className="text-sm font-medium mt-1">
                      Bazartand, Ramgarh Cantonment
                    </p>
                  </div>
                  <span className="text-xs text-[#C4B5FD] tabular-nums">
                    PIN 829122
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative (mirrors Casa Momo "Hi, I'm Moritz" warmth) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <div className="inline-flex items-center gap-3 rounded-[2px] bg-[#050505] px-4 py-2 mb-5">
                <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#FFD700]">
                  About
                </span>
                <DeventsLogo size="sm" />
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#050505] leading-[1.06] text-balance mb-7">
                Thoughtful wedding direction &amp; seamless hospitality, built around your family.
              </h2>

              <div className="space-y-5 text-base sm:text-lg text-[#050505]/80 leading-relaxed max-w-2xl">
                <p>
                  Headquartered in Bazartand, Ramgarh Cantonment, Devents is a complete wedding and event planning studio trusted by families and corporate hosts aged 25 to 35 who want celebrations that feel deeply personal, warm, and unhurried.
                </p>
                <p>
                  From intimate ring ceremonies and milestone birthdays to multi-day heritage weddings with choreographed fireworks, cold-pyro SFX, custom floral architecture, and royal catering, our in-house production team manages every detail under one roof across Jharkhand, Bihar, and Delhi NCR.
                </p>
              </div>
            </div>

            {/* Quiet Architectural Metrics Row (no pill enclosures) */}
            <div className="mt-10 pt-8 border-t border-[#050505]/12 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#050505] tabular-nums">
                  180+
                </p>
                <p className="text-xs sm:text-sm text-[#050505]/65 mt-1">
                  Weddings &amp; Galas Produced
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#5B21B6] tabular-nums">
                  9 Cities
                </p>
                <p className="text-xs sm:text-sm text-[#050505]/65 mt-1">
                  Jharkhand, Bihar &amp; Delhi NCR
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#050505] tabular-nums">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-[#050505]/65 mt-1">
                  Bespoke Custom Quotations
                </p>
              </div>
            </div>

            {/* Dual Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#050505] px-6 py-3.5 text-sm font-semibold text-[#FFD700] hover:bg-[#5B21B6] hover:text-[#FAF6EE] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Get a Custom Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#050505]/25 px-5 py-3.5 text-sm font-medium text-[#050505] hover:border-[#5B21B6] hover:text-[#5B21B6] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start Inquiry Form</span>
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#050505]/75 hover:text-[#050505] transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
