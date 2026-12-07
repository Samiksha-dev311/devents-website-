import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/deventsData';

export const TestimonialsSection: React.FC = () => {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = TESTIMONIALS[featuredIndex];

  const handlePrev = () => {
    setFeaturedIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setFeaturedIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="bg-[#FFF0CA] text-[#050505] py-20 sm:py-32 border-t border-[#050505]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Top Rating Summary Row (mirrors Casa Momo Recent Reviews 5.00 / 5 anchor) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-[#050505]/12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#5B21B6] mb-3">
              Client Stories &amp; Reviews
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#050505] leading-[1.06] text-balance">
              Trusted by families &amp; hosts across Eastern &amp; Northern India.
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center justify-between lg:justify-end gap-8">
            <div>
              <div className="flex items-baseline gap-1.5 tabular-nums">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#050505]">
                  5.00
                </span>
                <span className="text-lg text-[#050505]/60">/ 5</span>
              </div>
              <div className="flex items-center gap-1 mt-1.5 text-[#5B21B6]" aria-label="Rated 5 out of 5">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
            </div>

            <div className="h-12 w-px bg-[#050505]/15 hidden sm:block" />

            <div className="space-y-1 text-sm">
              <p className="font-semibold text-[#050505] tabular-nums">
                180+ Verified Celebrations
              </p>
              <p className="text-[#050505]/70">
                Weddings · Fireworks &amp; SFX · Birthdays · Corporate
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Spotlight Testimonial */}
        <motion.div
          key={featured.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#050505]/12"
        >
          <div className="lg:col-span-8">
            <blockquote className="font-serif italic text-2xl sm:text-4xl leading-[1.24] text-[#050505] text-balance">
              “{featured.quote}”
            </blockquote>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6 lg:pl-8">
            <div className="space-y-1.5">
              <p className="text-lg font-semibold text-[#050505]">
                {featured.name}
              </p>
              <p className="text-sm text-[#5B21B6] font-medium">
                {featured.eventType} · {featured.city}
              </p>
              <p className="text-xs text-[#050505]/70 pt-1">
                Outcome: {featured.outcome}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#050505]/25 text-[#050505] hover:bg-[#050505] hover:text-[#FFD700] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#050505]/25 text-[#050505] hover:bg-[#050505] hover:text-[#FFD700] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="text-xs text-[#050505]/65 tabular-nums ml-2">
                0{featuredIndex + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Clean Unboxed Grid of Client Stories */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.slice(0, 3).map((item, idx) => {
            const isSelected = TESTIMONIALS[featuredIndex].id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFeaturedIndex(idx)}
                className={`text-left p-6 rounded-[2px] border transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#050505] text-[#FAF6EE] border-[#050505]'
                    : 'bg-[#FAF6EE]/70 text-[#050505] border-[#050505]/12 hover:border-[#5B21B6]/50'
                }`}
              >
                <p
                  className={`text-xs font-medium mb-3 ${
                    isSelected ? 'text-[#FFD700]' : 'text-[#5B21B6]'
                  }`}
                >
                  {item.eventType} · {item.city}
                </p>
                <p
                  className={`text-sm leading-relaxed line-clamp-3 mb-4 ${
                    isSelected ? 'text-[#FAF6EE]/85' : 'text-[#050505]/80'
                  }`}
                >
                  “{item.quote}”
                </p>
                <p className="text-sm font-semibold">{item.name}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
