/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationsSection } from './components/LocationsSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('Wedding Planning');
  const [selectedCity, setSelectedCity] = useState('Ramgarh Cantonment');

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceQuote = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToQuote();
  };

  const handleSelectLocationQuote = (cityName: string) => {
    setSelectedCity(cityName);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FAF6EE]">
      <Navbar onQuoteClick={scrollToQuote} />
      <main>
        <HeroSection onScrollToQuote={scrollToQuote} />
        <PortfolioSection onSelectServiceQuote={handleSelectServiceQuote} />
        <AboutSection onQuoteClick={scrollToQuote} />
        <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />
        <TestimonialsSection />
        <LocationsSection onSelectLocationQuote={handleSelectLocationQuote} />
        <InquirySection
          preselectedService={selectedService}
          preselectedCity={selectedCity}
        />
      </main>
      <Footer />
    </div>
  );
}
