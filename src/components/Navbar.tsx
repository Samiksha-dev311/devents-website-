import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DeventsLogo, RollingText } from './DeventsLogo';
import { BUSINESS_INFO } from '../data/deventsData';

interface NavbarProps {
  onQuoteClick: () => void;
}

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Locations', href: '#locations' },
];

export const Navbar: React.FC<NavbarProps> = ({ onQuoteClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'bg-[#050505]/92 backdrop-blur-md border-b border-white/10 py-3'
            : 'bg-gradient-to-b from-[#050505]/70 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            aria-label="Devents home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-sm shrink-0"
          >
            <DeventsLogo variant="light" size="sm" />
          </a>

          {/* Zone 2: Single-line clean typographic nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FAF6EE]/85"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="group py-1 hover:text-[#FFD700] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-sm"
              >
                <RollingText text={item.label} />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onQuoteClick}
              className="hidden sm:inline-flex items-center justify-center rounded-[2px] bg-[#FFD700] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#050505] hover:bg-[#F5C518] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              <RollingText text="Get a Custom Quote" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/15 bg-[#131415]/80 text-[#FAF6EE] hover:border-[#FFD700]/60 hover:text-[#FFD700] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-lg md:hidden flex flex-col justify-between px-6 pt-24 pb-10"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Menu"
        >
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="border-b border-white/10 pb-4 text-2xl font-medium tracking-tight text-[#FAF6EE] hover:text-[#FFD700] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuoteClick();
              }}
              className="w-full rounded-[2px] bg-[#FFD700] py-3.5 text-sm font-semibold text-[#050505] hover:bg-[#F5C518] transition-colors cursor-pointer"
            >
              Get a Custom Quote
            </button>
            <div className="flex items-center justify-between text-xs text-[#FAF6EE]/70">
              <span>{BUSINESS_INFO.phoneDisplay}</span>
              <span>Ramgarh · Ranchi · Delhi NCR</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
