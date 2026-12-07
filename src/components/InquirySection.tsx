import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  LOCATIONS_SERVED,
  SERVICES,
  buildWhatsAppLink,
} from '../data/deventsData';

interface InquirySectionProps {
  preselectedService: string;
  preselectedCity: string;
}

export const InquirySection: React.FC<InquirySectionProps> = ({
  preselectedService,
  preselectedCity,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding Planning');
  const [city, setCity] = useState('Ramgarh Cantonment');
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('250 – 500 Guests');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setEventType(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedCity) {
      setCity(preselectedCity);
      setSubmitted(false);
    }
  }, [preselectedCity]);

  const composeWhatsAppSummary = () => {
    const lines = [
      `Hello Devents, I would like to get a custom quote:`,
      `• Name: ${name || 'Not specified'}`,
      `• Phone: ${phone || 'Not specified'}`,
      `• Event / Service: ${eventType}`,
      `• City: ${city}`,
      `• Preferred Date: ${eventDate || 'Flexible'}`,
      `• Estimated Guests: ${guests}`,
      notes ? `• Vision / Notes: ${notes}` : '',
    ].filter(Boolean);
    return buildWhatsAppLink(lines.join('\n'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name so our planners can address you properly.');
      return;
    }

    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="quote"
      className="bg-[#FAF6EE] text-[#050505] py-20 sm:py-32 border-t border-[#050505]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct WhatsApp, Call & Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#5B21B6] mb-3">
                Bespoke Proposals
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#050505] leading-[1.06] text-balance">
                Tell us about your celebration.
              </h2>
              <p className="text-base text-[#050505]/75 mt-4 leading-relaxed max-w-md">
                We never lock you into fixed packages. Every wedding, fireworks showcase, birthday, and corporate evening receives a tailored quote built around your guest count and venue.
              </p>
            </div>

            {/* Primary WhatsApp & Secondary Call Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={composeWhatsAppSummary()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-4 rounded-[2px] bg-[#050505] px-6 py-4 text-sm font-semibold text-[#FFD700] hover:bg-[#5B21B6] hover:text-[#FAF6EE] transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Get a Custom Quote on WhatsApp</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-between gap-4 rounded-[2px] border border-[#050505]/25 bg-white/60 px-6 py-4 text-sm font-semibold text-[#050505] hover:border-[#5B21B6] hover:text-[#5B21B6] transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.instagramUrlPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-4 rounded-[2px] border border-[#050505]/15 px-6 py-3.5 text-sm font-medium text-[#050505]/80 hover:border-[#050505] hover:text-[#050505] transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-[#5B21B6]" aria-hidden="true" />
                  <span>Instagram · [ADD HANDLE]</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Contact Metadata */}
            <div className="pt-6 border-t border-[#050505]/12 space-y-3 text-sm text-[#050505]/75">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#050505]/50">
                  Address
                </p>
                <p className="font-medium text-[#050505] mt-0.5">
                  {BUSINESS_INFO.address}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#050505]/50">
                    Email (Placeholder)
                  </p>
                  <p className="font-medium text-[#050505] mt-0.5">
                    {BUSINESS_INFO.emailPlaceholder}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#050505]/50">
                    Hours (Placeholder)
                  </p>
                  <p className="font-medium text-[#050505] mt-0.5">
                    {BUSINESS_INFO.workingHoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Custom Quote Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2px] border border-[#050505]/15 bg-white p-6 sm:p-10">
              {submitted ? (
                <div className="py-8 space-y-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-[#5B21B6]/10 text-[#5B21B6]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#050505]">
                    Custom quote request prepared for {name}.
                  </h3>
                  <p className="text-base text-[#050505]/75 leading-relaxed max-w-lg">
                    Thank you for sharing your celebration details for{' '}
                    <span className="font-medium text-[#050505]">{eventType}</span>{' '}
                    in <span className="font-medium text-[#050505]">{city}</span>.
                    For the fastest response from our Ramgarh planning desk, send your brief straight to WhatsApp below or call us directly.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={composeWhatsAppSummary()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[2px] bg-[#050505] px-6 py-3.5 text-sm font-semibold text-[#FFD700] hover:bg-[#5B21B6] hover:text-[#FAF6EE] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Brief via WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-[2px] border border-[#050505]/25 px-5 py-3.5 text-sm font-medium text-[#050505] hover:border-[#050505] transition-colors cursor-pointer"
                    >
                      Edit Inquiry Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#050505]/10 pb-4">
                    <h3 className="text-xl font-semibold text-[#050505]">
                      Request a Custom Quote
                    </h3>
                    <p className="text-sm text-[#050505]/65 mt-1">
                      Share your date and location — we respond promptly with a personalized plan.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#050505]/70 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Aarav Singh"
                        className="w-full rounded-[2px] border border-[#050505]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#050505] placeholder:text-[#050505]/40 focus:border-[#5B21B6] focus:outline-none focus:ring-1 focus:ring-[#5B21B6]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#050505]/70 mb-2"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-[2px] border border-[#050505]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#050505] placeholder:text-[#050505]/40 focus:border-[#5B21B6] focus:outline-none focus:ring-1 focus:ring-[#5B21B6]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#050505]/70 mb-2"
                      >
                        Primary Service / Event
                      </label>
                      <select
                        id="inquiry-service"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full rounded-[2px] border border-[#050505]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#050505] focus:border-[#5B21B6] focus:outline-none focus:ring-1 focus:ring-[#5B21B6]"
                      >
                        <option value="Complete Event Planning">
                          Complete Event Planning
                        </option>
                        {SERVICES.map((s) => (
                          <option key={s.number} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-city"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#050505]/70 mb-2"
                      >
                        Event City
                      </label>
                      <select
                        id="inquiry-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-[2px] border border-[#050505]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#050505] focus:border-[#5B21B6] focus:outline-none focus:ring-1 focus:ring-[#5B21B6]"
                      >
                        {LOCATIONS_SERVED.map((loc) => (
                          <option key={loc.city} value={loc.city}>
                            {loc.city}
                          </option>
                        ))}
                        <option value="Other Nearby City">
                          Other Nearby City
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#050505]/70 mb-2"
                      >
                        Preferred Event Date
                      </label>
                      <input
                        id="inquiry-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-[2px] border border-[#050505]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#050505] focus:border-[#5B21B6] focus:outline-none focus:ring-1 focus:ring-[#5B21B6]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#050505]/70 mb-2"
                      >
                        Estimated Guest Count
                      </label>
                      <select
                        id="inquiry-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full rounded-[2px] border border-[#050505]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#050505] focus:border-[#5B21B6] focus:outline-none focus:ring-1 focus:ring-[#5B21B6]"
                      >
                        <option value="Under 150 Guests">Under 150 Guests</option>
                        <option value="150 – 250 Guests">150 – 250 Guests</option>
                        <option value="250 – 500 Guests">250 – 500 Guests</option>
                        <option value="500 – 800 Guests">500 – 800 Guests</option>
                        <option value="800+ Guests">800+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#050505]/70 mb-2"
                    >
                      Celebration Details &amp; Requirements
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your venue, ceremony days, fireworks/SFX preferences, or catering style..."
                      className="w-full rounded-[2px] border border-[#050505]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#050505] placeholder:text-[#050505]/40 focus:border-[#5B21B6] focus:outline-none focus:ring-1 focus:ring-[#5B21B6]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#FFD700] px-7 py-3.5 text-sm font-semibold text-[#050505] hover:bg-[#F5C518] transition-colors cursor-pointer"
                    >
                      <span>Get a Custom Quote</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <span className="text-xs text-[#050505]/55">
                      No fixed packages · Custom proposals tailored per event
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
