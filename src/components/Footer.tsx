import React from 'react';
import { ArrowUpRight, Instagram, MessageCircle, Phone } from 'lucide-react';
import { DeventsLogo, RollingText } from './DeventsLogo';
import { BUSINESS_INFO, buildWhatsAppLink } from '../data/deventsData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] text-[#FAF6EE] border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="py-2">
              <DeventsLogo variant="light" size="lg" />
            </div>
            <p className="text-sm text-[#FAF6EE]/70 leading-relaxed max-w-sm">
              Complete wedding planning, bespoke floral décor, catering, SFX, fireworks, guest hospitality, birthdays, and corporate event production.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#FFD700] px-4 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#F5C518] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Quote</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrlPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/20 px-4 py-2.5 text-xs font-medium text-[#FAF6EE] hover:border-[#C4B5FD] hover:text-[#C4B5FD] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Instagram · [ADD HANDLE]</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Menu Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD700]">
              Menu
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/75">
              <li>
                <a href="#portfolio" className="group hover:text-[#FFD700] transition-colors">
                  <RollingText text="Portfolio" />
                </a>
              </li>
              <li>
                <a href="#about" className="group hover:text-[#FFD700] transition-colors">
                  <RollingText text="About Devents" />
                </a>
              </li>
              <li>
                <a href="#services" className="group hover:text-[#FFD700] transition-colors">
                  <RollingText text="Services" />
                </a>
              </li>
              <li>
                <a href="#testimonials" className="group hover:text-[#FFD700] transition-colors">
                  <RollingText text="Client Reviews" />
                </a>
              </li>
              <li>
                <a href="#locations" className="group hover:text-[#FFD700] transition-colors">
                  <RollingText text="Locations We Serve" />
                </a>
              </li>
              <li>
                <a href="#quote" className="group hover:text-[#FFD700] transition-colors">
                  <RollingText text="Get a Custom Quote" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C4B5FD]">
              Contact &amp; Studio
            </p>
            <div className="space-y-2.5 text-[#FAF6EE]/80">
              <p>{BUSINESS_INFO.address}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#FFD700] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </p>
              <p className="text-[#FAF6EE]/65">
                Email (Placeholder): {BUSINESS_INFO.emailPlaceholder}
              </p>
              <p className="text-[#FAF6EE]/65">
                Working Hours (Placeholder): {BUSINESS_INFO.workingHoursPlaceholder}
              </p>
              <p className="text-xs text-[#FAF6EE]/55 pt-1">
                Serving Ramgarh, Ranchi, Jamshedpur, Hazaribagh, Bokaro, Dhanbad, Gaya, Patna &amp; Delhi NCR.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF6EE]/55">
          <p>© {new Date().getFullYear()} Devents. All rights reserved.</p>
          <p>Bazartand, Ramgarh Cantonment, Jharkhand 829122</p>
        </div>
      </div>
    </footer>
  );
};
