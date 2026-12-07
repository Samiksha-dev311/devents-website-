(function () {
  'use strict';

  var whatsappBaseUrl = 'https://wa.me/916205198245';

  function buildWhatsAppLink(customText) {
    var defaultMsg =
      'Hello Devents, I would like to get a custom quote for an upcoming event.';
    return whatsappBaseUrl + '?text=' + encodeURIComponent(customText || defaultMsg);
  }

  window.DEVENTS_DATA = {
    businessInfo: {
      name: 'Devents',
      phoneDisplay: '+91 6205198245',
      phoneHref: 'tel:+916205198245',
      whatsappBaseUrl: whatsappBaseUrl,
      address: 'Bazartand, Ramgarh Cantonment, Jharkhand 829122',
      emailPlaceholder: 'hello@devents.in',
      workingHoursPlaceholder: 'Mon – Sun · 10:00 AM – 8:00 PM IST',
      instagramUrlPlaceholder: 'https://instagram.com/'
    },
    buildWhatsAppLink: buildWhatsAppLink,
    portfolioItems: [
      {
        id: 'royal-mandap',
        code: '01',
        title: 'Twilight Courtyard Mandap & Baraat Welcome',
        category: 'Weddings & Décor',
        location: 'Ranchi, Jharkhand',
        guestScale: '650 Guests',
        summary:
          'Architectural four-pillar ivory silk mandap framed by crystal chandeliers, brass diyas, and synchronized golden cold-spark fountains along the ceremonial aisle.',
        image: './assets/images/hero_wedding_mandap_1796633815970.jpg',
        alt: 'Grand outdoor Indian wedding mandap at twilight with warm golden lighting and sparkler aisle',
        featured: true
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
        image: './assets/images/event_wedding_decor_1796633815465.jpg',
        alt: 'Luxury wedding reception stage featuring royal purple velvet drapes, white orchids, yellow florals, and brass lanterns'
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
        image: './assets/images/event_fireworks_sfx_1796633815638.jpg',
        alt: 'Synchronized golden aerial fireworks and cold-sparkle fountains illuminating a wedding courtyard at night'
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
        image: './assets/images/event_catering_hospitality_1796633816379.jpg',
        alt: 'Candlelit wedding banquet table with floral runners, brass plates, and warm illuminated buffet arches'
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
        image: './assets/images/event_birthday_celebration_1796633817996.jpg',
        alt: 'Evening milestone birthday courtyard party with sculpted floral arch, string lights, and purple garden accents'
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
        image: './assets/images/event_corporate_gala_1796633817072.jpg',
        alt: 'Upscale corporate awards gala hall with geometric gold stage, purple uplighting, and crisp round banquet tables'
      }
    ],
    testimonials: [
      {
        id: 't1',
        name: 'Ananya & Siddharth Verma',
        eventType: 'Three-Day Destination Wedding',
        city: 'Ranchi',
        quote:
          'We wanted our Sangeet and courtyard mandap to feel intimate yet grand for 600 guests. Devents took over every vendor, hotel check-in, and floral cue so both families could actually enjoy the night.',
        outcome: '600 guests hosted across 4 ceremonies with zero schedule delays'
      },
      {
        id: 't2',
        name: 'Raghavendra Prasad',
        eventType: 'Jaimala Fireworks & SFX Production',
        city: 'Ramgarh Cantonment',
        quote:
          'The cold-pyro walkway and aerial gold fireworks timed to our daughter’s entry left every relative speechless. Their Ramgarh team handled safety, sound, and stage cues seamlessly.',
        outcome: 'Synchronized 16-point cold pyro + aerial finale on time'
      },
      {
        id: 't3',
        name: 'Meera & Kabir Singhania',
        eventType: 'Wedding Décor & Royal Catering',
        city: 'Jamshedpur',
        quote:
          'From the royal plum velvet reception backdrop to the candlelit banquet and live chaat stations, guests are still talking about the warmth of the food and service.',
        outcome: '500-guest seated & buffet service with 4.9/5 guest feedback'
      },
      {
        id: 't4',
        name: 'Neha & Vikramaditya Jha',
        eventType: 'Engagement & Ring Ceremony',
        city: 'Patna',
        quote:
          'Having one studio manage hospitality, stage production, and SFX in Patna removed months of stress. Their custom quote matched our priorities without hidden extras.',
        outcome: 'Complete turnkey execution across hospitality, decor & AV'
      },
      {
        id: 't5',
        name: 'Rohan Malhotra',
        eventType: '30th Milestone Birthday Soirée',
        city: 'Delhi NCR',
        quote:
          'Clean modern styling, warm courtyard lighting, and an incredible sound setup without any tacky balloons. It felt like an editorial dinner party that turned into a celebration.',
        outcome: '160-guest evening courtyard party styled in 18 hours'
      },
      {
        id: 't6',
        name: 'Shruti & Aditya Narayan',
        eventType: 'Corporate Annual Gala & Awards',
        city: 'Dhanbad',
        quote:
          'Devents delivered our regional dealer awards night with a sharp gold-and-purple stage, flawless LED playback, and warm hospitality for leadership travelling from three states.',
        outcome: '350 corporate delegates managed end-to-end'
      }
    ],
    locationsServed: [
      {
        city: 'Ramgarh Cantonment',
        region: 'Jharkhand · Headquarters',
        role: 'Registered Studio & Operations Base (Bazartand, 829122)',
        highlights: 'Full-scale wedding planning, banquet styling, fireworks inventory & production yard.'
      },
      {
        city: 'Ranchi',
        region: 'Jharkhand',
        role: 'Capital City Weddings & Resort Galas',
        highlights: 'Lawn mandaps, destination resort hospitality, sangeet production & corporate meets.'
      },
      {
        city: 'Jamshedpur',
        region: 'Jharkhand',
        role: 'Bespoke Receptions & Corporate Events',
        highlights: 'Steel-city club receptions, floral architecture, gourmet catering & executive galas.'
      },
      {
        city: 'Hazaribagh',
        region: 'Jharkhand',
        role: 'Heritage Courtyard & Family Celebrations',
        highlights: 'Traditional ceremonies, cold-pyro baraat entries, and full-family guest logistics.'
      },
      {
        city: 'Bokaro',
        region: 'Jharkhand',
        role: 'Weddings, Ring Ceremonies & Milestones',
        highlights: 'Turnkey banquet transformations, birthday soirées, and synchronized SFX.'
      },
      {
        city: 'Dhanbad',
        region: 'Jharkhand',
        role: 'Grand Social Weddings & Gala Productions',
        highlights: 'Large-format stage rigging, aerial pyrotechnics, and multi-day wedding management.'
      },
      {
        city: 'Patna',
        region: 'Bihar',
        role: 'Luxury Weddings & Hospitality',
        highlights: 'Multi-venue wedding choreography, royal catering teams, and guest concierge services.'
      },
      {
        city: 'Gaya',
        region: 'Bihar',
        role: 'Traditional & Destination Celebrations',
        highlights: 'Curated resort ceremonies, floral mandaps, and seamless travel & stay coordination.'
      },
      {
        city: 'Delhi NCR',
        region: 'National Capital Region',
        role: 'Contemporary Weddings & Private Soirées',
        highlights: 'Farmhouse celebrations, modern milestone birthdays, and boutique corporate productions.'
      }
    ]
  };
})();
