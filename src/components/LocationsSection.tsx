import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO, LOCATIONS_SERVED } from '../data/deventsData';

interface LocationsSectionProps {
  onSelectLocationQuote: (city: string) => void;
}

export const LocationsSection: React.FC<LocationsSectionProps> = ({
  onSelectLocationQuote,
}) => {
  const [selectedCity, setSelectedCity] = useState(LOCATIONS_SERVED[0].city);

  const activeHub =
    LOCATIONS_SERVED.find((hub) => hub.city === selectedCity) ||
    LOCATIONS_SERVED[0];

  return (
    <section
      id="locations"
      className="bg-[#131415] text-[#FAF6EE] py-20 sm:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#FFD700] mb-3">
              Locations We Serve
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#FAF6EE] leading-[1.08] text-balance">
              Rooted in Ramgarh Cantonment. Travelling across Jharkhand, Bihar &amp; Delhi NCR.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="text-sm sm:text-base text-[#FAF6EE]/75 max-w-md leading-relaxed">
              Our registered operations hub at Bazartand, Ramgarh Cantt dispatches full décor, fireworks, catering, and hospitality teams across nine major celebration hubs.
            </p>
          </div>
        </div>

        {/* Interactive City Selector + Embedded Headquarters Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: City Index Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {LOCATIONS_SERVED.map((hub) => {
                const isActive = hub.city === selectedCity;
                return (
                  <button
                    key={hub.city}
                    type="button"
                    onClick={() => setSelectedCity(hub.city)}
                    className={`p-4 rounded-[2px] border text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                      isActive
                        ? 'bg-[#5B21B6]/35 border-[#FFD700] text-[#FAF6EE]'
                        : 'bg-[#050505]/70 border-white/10 text-[#FAF6EE]/80 hover:border-white/30 hover:text-[#FAF6EE]'
                    }`}
                  >
                    <p className="text-xs text-[#C4B5FD] mb-1">{hub.region}</p>
                    <p
                      className={`text-base font-semibold ${
                        isActive ? 'text-[#FFD700]' : 'text-[#FAF6EE]'
                      }`}
                    >
                      {hub.city}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active City Detail Panel */}
            <motion.div
              key={activeHub.city}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-[2px] border border-white/12 bg-[#050505] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#FFD700]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {activeHub.city} · {activeHub.region}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-[#FAF6EE]">
                  {activeHub.role}
                </h3>
                <p className="text-sm text-[#FAF6EE]/70 leading-relaxed max-w-xl">
                  {activeHub.highlights}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectLocationQuote(activeHub.city)}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#FFD700] px-5 py-3 text-xs font-semibold text-[#050505] hover:bg-[#F5C518] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Quote in {activeHub.city}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          </div>

          {/* Right: Bazartand Ramgarh Studio Address & Map */}
          <div className="lg:col-span-5 flex flex-col rounded-[2px] border border-white/12 bg-[#050505] overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-white/10">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C4B5FD]">
                Headquarters &amp; Studio
              </p>
              <p className="text-base font-medium text-[#FAF6EE] mt-1.5">
                {BUSINESS_INFO.address}
              </p>
            </div>
            <div className="relative flex-1 min-h-[280px] bg-[#131415]">
              <iframe
                title="Devents Office Location in Bazartand, Ramgarh Cantonment"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d513.8491517500336!2d85.5256235!3d23.6267933!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4f5620a675175%3A0x3b1b3dba31d4f9ee!2sDevents!5e1!3m2!1sen!2sin!4v1740047710842!5m2!1sen!2sin"
                className="h-full w-full min-h-[280px] border-0 grayscale contrast-110"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
