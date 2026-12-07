import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { DeventsLogo } from './DeventsLogo';
import { BUSINESS_INFO, HERO_IMAGE, buildWhatsAppLink } from '../data/deventsData';

interface HeroSectionProps {
  onScrollToQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToQuote }) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#050505] text-[#FAF6EE] flex flex-col justify-between pt-24 pb-8 sm:pb-12"
    >
      {/* Parallax Background Photograph */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured scrim with subtle deep purple twilight warmth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/35 to-[#050505]/95" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#260D4D]/45 via-transparent to-[#050505]/40" />
      </motion.div>

      {/* Top Editorial Caption Row (mirrors casamomo.at poetic intro placement) */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 pt-6 sm:pt-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h1 className="font-serif italic font-normal text-[clamp(1.65rem,2.7vw,2.75rem)] leading-[1.18] tracking-[-0.01em] text-[#FAF6EE] max-w-2xl text-balance">
              Between quiet elegance and grand spectacle, a celebration unfolds where families arrive, breathe, and cherish every ritual.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:justify-self-end flex flex-col items-start lg:items-end gap-4"
          >
            <p className="text-sm sm:text-base text-[#FAF6EE]/80 lg:text-right max-w-md leading-relaxed">
              Complete wedding &amp; event planning from Bazartand, Ramgarh Cantonment — crafting bespoke décor, catering, SFX, fireworks, and hospitality across Jharkhand, Bihar &amp; Delhi NCR.
            </p>

            {/* Primary WhatsApp CTA + Secondary Call CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#FFD700] px-6 py-3.5 text-sm font-semibold text-[#050505] hover:bg-[#F5C518] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Get a Custom Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#FAF6EE]/30 bg-[#050505]/55 backdrop-blur-sm px-5 py-3.5 text-sm font-medium text-[#FAF6EE] hover:border-[#FFD700] hover:text-[#FFD700] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
              >
                <Phone className="h-4 w-4 text-[#FFD700]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onScrollToQuote}
                className="text-xs font-medium text-[#C4B5FD] hover:text-[#FFD700] underline underline-offset-4 transition-colors px-2 py-2 whitespace-nowrap cursor-pointer"
              >
                Or build inquiry brief
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Monumental Official Devents Logo Lockup */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 mt-auto pt-8 sm:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 mb-2 text-xs sm:text-sm text-[#FAF6EE]/75">
          <span>Wedding Planning · Décor · Catering · SFX &amp; Fireworks · Hospitality</span>
          <span className="tabular-nums text-[#FFD700] font-medium">
            Bazartand, Ramgarh Cantt · Serving Jharkhand, Bihar &amp; Delhi
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-start overflow-visible pt-2"
        >
          <DeventsLogo size="hero" />
        </motion.div>
      </div>
    </section>
  );
};
