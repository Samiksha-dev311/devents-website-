import heroMandapImg from '../assets/images/hero_wedding_mandap_1796633815970.jpg';
import weddingDecorImg from '../assets/images/event_wedding_decor_1796633815465.jpg';
import fireworksSfxImg from '../assets/images/event_fireworks_sfx_1796633815638.jpg';
import cateringHospitalityImg from '../assets/images/event_catering_hospitality_1796633816379.jpg';
import birthdayCelebrationImg from '../assets/images/event_birthday_celebration_1796633817996.jpg';
import corporateGalaImg from '../assets/images/event_corporate_gala_1796633817072.jpg';

export const BUSINESS_INFO = {
  name: 'Devents',
  tagline: 'Complete Wedding & Event Planning',
  phoneDisplay: '+91 6205198245',
  phoneHref: 'tel:+916205198245',
  whatsappNumber: '916205198245',
  whatsappBaseUrl: 'https://wa.me/916205198245',
  address: 'Bazartand, Ramgarh Cantonment, Jharkhand 829122',
  emailPlaceholder: 'hello@devents.in',
  workingHoursPlaceholder: 'Mon – Sun · 10:00 AM – 8:00 PM IST',
  instagramHandlePlaceholder: '@devents.in',
  instagramUrlPlaceholder: 'https://instagram.com/',
};

export function buildWhatsAppLink(customText?: string): string {
  const defaultMsg =
    'Hello Devents, I would like to get a custom quote for an upcoming event.';
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    customText || defaultMsg
  )}`;
}

export interface PortfolioItem {
  id: string;
  code: string;
  title: string;
  category: 'Weddings & Décor' | 'Fireworks & SFX' | 'Catering & Hospitality' | 'Birthdays & Galas';
  location: string;
  guestScale: string;
  summary: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const HERO_IMAGE = {
  src: heroMandapImg,
  alt: 'Twilight Indian wedding mandap courtyard crafted by Devents with ivory drapery, marigold florals, crystal chandeliers, and cold-spark fountains',
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'royal-mandap',
    code: '01',
    title: 'Twilight Courtyard Mandap & Baraat Welcome',
    category: 'Weddings & Décor',
    location: 'Ranchi, Jharkhand',
    guestScale: '650 Guests',
    summary:
      'Architectural four-pillar ivory silk mandap framed by crystal chandeliers, brass diyas, and synchronized golden cold-spark fountains along the ceremonial aisle.',
    image: heroMandapImg,
    alt: 'Grand outdoor Indian wedding mandap at twilight with warm golden lighting and sparkler aisle',
    featured: true,
  },
  {
    id: 'velvet-orchid-stage',
    code: '02',
    title: 'Royal Plum & Gold Floral Reception Stage',
    category: 'Weddings & Décor',
    location: 'Ramgarh Cantonment, Jharkhand',
    guestScale: '450 Guests',
    summary:
      'Deep royal purple velvet draping paired with cascading white phalaenopsis orchids, saffron marigold clusters, and antique brushed-brass lanterns.',
    image: weddingDecorImg,
    alt: 'Luxury wedding reception stage featuring royal purple velvet drapes, white orchids, yellow florals, and brass lanterns',
  },
  {
    id: 'palace-pyro-finale',
    code: '03',
    title: 'Choreographed Aerial Fireworks & Cold-Pyro Walkway',
    category: 'Fireworks & SFX',
    location: 'Patna, Bihar',
    guestScale: '800 Guests',
    summary:
      'Time-coded aerial chrysanthemum shells paired with 16 symmetrical smokeless cold-pyro fountains for the couple’s grand Jaimala entry.',
    image: fireworksSfxImg,
    alt: 'Synchronized golden aerial fireworks and cold-sparkle fountains illuminating a wedding courtyard at night',
  },
  {
    id: 'candlelit-banquet',
    code: '04',
    title: 'Heritage Courtyard Banquet & Royal Hospitality',
    category: 'Catering & Hospitality',
    location: 'Jamshedpur, Jharkhand',
    guestScale: '500 Guests',
    summary:
      'Long-table floral runners, brushed brass tableware, live artisanal chaat and tandoor counters, and dedicated guest concierge desks.',
    image: cateringHospitalityImg,
    alt: 'Candlelit wedding banquet table with floral runners, brass plates, and warm illuminated buffet arches',
  },
  {
    id: 'courtyard-milestone-soiree',
    code: '05',
    title: 'Golden Courtyard Milestone Birthday Soirée',
    category: 'Birthdays & Galas',
    location: 'Bokaro & Dhanbad, Jharkhand',
    guestScale: '180 Guests',
    summary:
      'Sculpted cream and saffron floral arch, warm bistro canopies, violet botanical uplighting, and tailored acoustic lounge seating.',
    image: birthdayCelebrationImg,
    alt: 'Evening milestone birthday courtyard party with sculpted floral arch, string lights, and purple garden accents',
  },
  {
    id: 'corporate-gala-production',
    code: '06',
    title: 'Architectural Gold Stage & Annual Awards Gala',
    category: 'Birthdays & Galas',
    location: 'Delhi NCR',
    guestScale: '350 Guests',
    summary:
      'Custom geometric brushed-gold stage backdrop, calibrated plum and amber theatrical lighting, full AV rigging, and plated gala dining.',
    image: corporateGalaImg,
    alt: 'Upscale corporate awards gala hall with geometric gold stage, purple uplighting, and crisp round banquet tables',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Wedding Planning',
    shortTag: 'End-to-End Choreography',
    description:
      'Complete multi-day orchestration from Roka and Haldi to Sangeet, Baraat, and Reception—aligned to your family traditions, timelines, and venues.',
    deliverables: ['Venue Scouting', 'Vendor Management', 'Ritual Timelines', 'Show Calling'],
  },
  {
    number: '02',
    title: 'Wedding Décor',
    shortTag: 'Floral & Architectural Scenography',
    description:
      'Custom mandaps, velvet and silk drapery, fresh floral installations, brass accents, and mood-lit lounge zones designed fresh for every celebration.',
    deliverables: ['Custom Mandaps', 'Floral Installations', 'Stage Architecture', 'Table Styling'],
  },
  {
    number: '03',
    title: 'Catering',
    shortTag: 'Curated Regional & Global Menus',
    description:
      'Refined multi-cuisine menus blending authentic Jharkhandi, Bihari, and North Indian royal feasts with live counters and attentive table service.',
    deliverables: ['Custom Menu Design', 'Live Artisanal Counters', 'Hygienic Kitchen Ops', 'Seated Banquet Service'],
  },
  {
    number: '04',
    title: 'SFX & Cold Pyro',
    shortTag: 'Atmospheric Special Effects',
    description:
      'Indoor-safe smokeless cold sparklers, low-lying dry-ice clouds for first dances, CO2 jets, and confetti bursts synchronized to music cues.',
    deliverables: ['Cold Spark Fountains', 'Dry Ice Clouds', 'Confetti & CO2 Cannons', 'Synchronized Cueing'],
  },
  {
    number: '05',
    title: 'Fireworks',
    shortTag: 'Licensed Sky Pyrotechnics',
    description:
      'High-altitude aerial shells, colour-matched gold and violet sky bursts, and perimeter fireworks displays managed by trained safety technicians.',
    deliverables: ['Aerial Display Design', 'Baraat Pyro Entry', 'Safety Perimeters', 'Venue Clearances'],
  },
  {
    number: '06',
    title: 'Hospitality',
    shortTag: 'Guest Concierge & Logistics',
    description:
      'Warm hotel check-ins, airport and station transfers, welcome hampers, shadow teams for elders, and seamless RSVPs so hosts can simply celebrate.',
    deliverables: ['Hotel & Room Blocks', 'Fleet Transfers', 'Welcome Hampers', '24/7 Guest Desk'],
  },
  {
    number: '07',
    title: 'Event Production',
    shortTag: 'Sound, Light & Stage Rigging',
    description:
      'Concert-grade line-array audio, intelligent moving-head lighting, LED walls, trussing, and weather-proof pandal engineering built for scale.',
    deliverables: ['Truss & Stage Build', 'Intelligent Lighting', 'Line-Array Audio', 'LED & AV Direction'],
  },
  {
    number: '08',
    title: 'Birthday Events',
    shortTag: 'Milestone & Theme Soirées',
    description:
      'From first birthdays to 25th, 30th, and 50th evening soirées—thoughtful themes, floral photo backdrops, interactive entertainment, and dessert bars.',
    deliverables: ['Bespoke Theme Design', 'Lounge & Photo Zones', 'Live Music & DJs', 'Custom Cake & Bar Styling'],
  },
  {
    number: '09',
    title: 'Corporate & Social Events',
    shortTag: 'Galas, Launches & Anniversaries',
    description:
      'Executive summits, annual awards nights, dealer meets, anniversaries, and private family celebrations delivered with crisp timing and polish.',
    deliverables: ['Brand Stage Design', 'AV & Keynote Support', 'Gala Dinners', 'Private Anniversaries'],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Architectural Warmth',
    text: 'Every mandap, stage, and table is composed around proportion, candlelight, and tactile materials—never off-the-shelf clutter.',
  },
  {
    index: '02',
    title: 'Graceful Hospitality',
    text: 'Your guests experience effortless arrival, warm guidance, and unhurried comfort from airport pickup to the final Vidaai.',
  },
  {
    index: '03',
    title: 'Synchronized Spectacle',
    text: 'From quiet pheras to thunderous golden fireworks and precision SFX, every emotional peak lands right on cue.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  eventType: string;
  city: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Ananya & Siddharth Verma',
    eventType: 'Three-Day Destination Wedding',
    city: 'Ranchi',
    quote:
      'We wanted our Sangeet and courtyard mandap to feel intimate yet grand for 600 guests. Devents took over every vendor, hotel check-in, and floral cue so both families could actually enjoy the night.',
    outcome: '600 guests hosted across 4 ceremonies with zero schedule delays',
  },
  {
    id: 't2',
    name: 'Raghavendra Prasad',
    eventType: 'Jaimala Fireworks & SFX Production',
    city: 'Ramgarh Cantonment',
    quote:
      'The cold-pyro walkway and aerial gold fireworks timed to our daughter’s entry left every relative speechless. Their Ramgarh team handled safety, sound, and stage cues seamlessly.',
    outcome: 'Synchronized 16-point cold pyro + aerial finale on time',
  },
  {
    id: 't3',
    name: 'Meera & Kabir Singhania',
    eventType: 'Wedding Décor & Royal Catering',
    city: 'Jamshedpur',
    quote:
      'From the royal plum velvet reception backdrop to the candlelit banquet and live chaat stations, guests are still talking about the warmth of the food and service.',
    outcome: '500-guest seated & buffet service with 4.9/5 guest feedback',
  },
  {
    id: 't4',
    name: 'Neha & Vikramaditya Jha',
    eventType: 'Engagement & Ring Ceremony',
    city: 'Patna',
    quote:
      'Having one studio manage hospitality, stage production, and SFX in Patna removed months of stress. Their custom quote matched our priorities without hidden extras.',
    outcome: 'Complete turnkey execution across hospitality, decor & AV',
  },
  {
    id: 't5',
    name: 'Rohan Malhotra',
    eventType: '30th Milestone Birthday Soirée',
    city: 'Delhi NCR',
    quote:
      'Clean modern styling, warm courtyard lighting, and an incredible sound setup without any tacky balloons. It felt like an editorial dinner party that turned into a celebration.',
    outcome: '160-guest evening courtyard party styled in 18 hours',
  },
  {
    id: 't6',
    name: 'Shruti & Aditya Narayan',
    eventType: 'Corporate Annual Gala & Awards',
    city: 'Dhanbad',
    quote:
      'Devents delivered our regional dealer awards night with a sharp gold-and-purple stage, flawless LED playback, and warm hospitality for leadership travelling from three states.',
    outcome: '350 corporate delegates managed end-to-end',
  },
];

export interface LocationHub {
  city: string;
  region: string;
  role: string;
  highlights: string;
}

export const LOCATIONS_SERVED: LocationHub[] = [
  {
    city: 'Ramgarh Cantonment',
    region: 'Jharkhand · Headquarters',
    role: 'Registered Studio & Operations Base (Bazartand, 829122)',
    highlights: 'Full-scale wedding planning, banquet styling, fireworks inventory & production yard.',
  },
  {
    city: 'Ranchi',
    region: 'Jharkhand',
    role: 'Capital City Weddings & Resort Galas',
    highlights: 'Lawn mandaps, destination resort hospitality, sangeet production & corporate meets.',
  },
  {
    city: 'Jamshedpur',
    region: 'Jharkhand',
    role: 'Bespoke Receptions & Corporate Events',
    highlights: 'Steel-city club receptions, floral architecture, gourmet catering & executive galas.',
  },
  {
    city: 'Hazaribagh',
    region: 'Jharkhand',
    role: 'Heritage Courtyard & Family Celebrations',
    highlights: 'Traditional ceremonies, cold-pyro baraat entries, and full-family guest logistics.',
  },
  {
    city: 'Bokaro',
    region: 'Jharkhand',
    role: 'Weddings, Ring Ceremonies & Milestones',
    highlights: 'Turnkey banquet transformations, birthday soirées, and synchronized SFX.',
  },
  {
    city: 'Dhanbad',
    region: 'Jharkhand',
    role: 'Grand Social Weddings & Gala Productions',
    highlights: 'Large-format stage rigging, aerial pyrotechnics, and multi-day wedding management.',
  },
  {
    city: 'Patna',
    region: 'Bihar',
    role: 'Luxury Weddings & Hospitality',
    highlights: 'Multi-venue wedding choreography, royal catering teams, and guest concierge services.',
  },
  {
    city: 'Gaya',
    region: 'Bihar',
    role: 'Traditional & Destination Celebrations',
    highlights: 'Curated resort ceremonies, floral mandaps, and seamless travel & stay coordination.',
  },
  {
    city: 'Delhi NCR',
    region: 'National Capital Region',
    role: 'Contemporary Weddings & Private Soirées',
    highlights: 'Farmhouse celebrations, modern milestone birthdays, and boutique corporate productions.',
  },
];
