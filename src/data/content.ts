import type { BlogArticle, BookingExtra, BookingRecord } from '../types';

export const DUBAI_PLACES: string[] = [
  'Dubai International Airport (DXB) — Terminal 3 Arrivals',
  'Dubai International Airport (DXB) — Terminal 1 VIP',
  'Al Maktoum International Airport (DWC) — Jetex Private Terminal',
  'Zayed International Airport (AUH) — Abu Dhabi',
  'Burj Khalifa & Armani Hotel, Downtown Dubai',
  'Burj Al Arab Jumeirah, Umm Suqeim',
  'Atlantis The Royal, Palm Jumeirah',
  'One&Only The Palm, West Crescent',
  'DIFC Gate Village, Trade Centre',
  'Bulgari Resort Dubai, Jumeirah Bay Island',
  'Address Downtown, Sheikh Mohammed bin Rashid Blvd',
  'Dubai Marina Mall & Pier 7',
  'Emirates Hills, Sector E',
  'Louvre Abu Dhabi, Saadiyat Island',
];

export const BOOKING_EXTRAS: BookingExtra[] = [
  {
    id: 'meet-greet',
    label: 'VIP Terminal Meet & Greet',
    labelAr: 'استقبال VIP داخل المطار',
    priceAed: 150,
    description: 'Chauffeur waits inside arrivals hall with bespoke name board and baggage porter assistance.',
  },
  {
    id: 'child-seat',
    label: 'Cybex ISOFIX Child Seat',
    labelAr: 'مقعد أطفال ISOFIX فاخر',
    priceAed: 90,
    description: 'Sanitized rear-facing or forward-facing luxury safety seat installed prior to pickup.',
  },
  {
    id: 'cabin-wifi',
    label: 'Dedicated 5G Cabin Wi-Fi',
    labelAr: 'إنترنت 5G مخصص بالمقصورة',
    priceAed: 0,
    description: 'Complimentary encrypted high-speed Wi-Fi for seamless video calls en route.',
  },
  {
    id: 'refreshments',
    label: 'Artisanal Dates & Chilled Voss',
    labelAr: 'مياه فوس المبردة وتمور فاخرة',
    priceAed: 0,
    description: 'Complimentary chilled still & sparkling glass water with Bateel dates.',
  },
  {
    id: 'extra-stop',
    label: 'Additional En-Route Stop (20 min)',
    labelAr: 'توقف إضافي في الطريق (20 دقيقة)',
    priceAed: 120,
    description: 'Include an extra pickup, hotel drop, or quick DIFC stop along your route.',
  },
];

export const CAR_HOTSPOTS = [
  {
    id: 'leather',
    x: 42,
    y: 54,
    title: 'Quilted Nappa Leather',
    titleAr: 'جلد النابا المبطن الفاخر',
    detail: '43.5° reclining executive rear lounge seats with active ventilation, calf rests, and hot-stone massage.',
    detailAr: 'مقاعد خلفية تنفيذية قابلة للإمالة حتى 43.5 درجة مع تهوية وتدليك مريح.',
  },
  {
    id: 'screens',
    x: 68,
    y: 44,
    title: 'Rear OLED Smart Screens',
    titleAr: 'شاشات OLED ذكية خلفية',
    detail: 'Dual high-resolution cabin tablets for live flight maps, climate tuning, and private streaming.',
    detailAr: 'شاشات خلفية عالية الدقة لمتابعة الرحلات والتحكم بالمناخ والترفيه.',
  },
  {
    id: 'privacy',
    x: 56,
    y: 34,
    title: 'Acoustic Privacy Glass',
    titleAr: 'زجاج عازل للصوت والخصوصية',
    detail: 'Infrared-reflecting laminated glazing and electric rear blinds block Dubai heat and outside noise.',
    detailAr: 'زجاج مصفح عازل للحرارة والضوضاء مع ستائر كهربائية للخصوصية التامة.',
  },
  {
    id: 'refreshments',
    x: 28,
    y: 66,
    title: 'Chilled Refreshment Console',
    titleAr: 'مبرد الضيافة الفاخرة',
    detail: 'Integrated rear cooler stocked with chilled glass Voss water, cold eucalyptus towels, and fine dates.',
    detailAr: 'ثلاجة مدمجة تحتوي على مياه مبردة ومناشف معطرة باردة وتمور مختارة.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote: 'After a fourteen-hour flight into DXB Terminal 3, stepping into a pre-cooled Maybach with a chauffeur who already tracked our early landing felt genuinely restorative.',
    name: 'Claire Beaumont',
    role: 'Managing Director, Lumière Advisory Geneva',
    trip: 'DXB Terminal 3 → Bulgari Resort Dubai',
  },
  {
    id: 't2',
    quote: 'We booked three S-Class sedans and a V-Class for our two-day DIFC investor roadshow. Every single pickup happened ten minutes ahead of schedule without a single phone call needed.',
    name: 'Tariq Al-Mansoori',
    role: 'Partner, Crescent Horizon Capital',
    trip: 'Corporate Roadshow · 16 Hours',
  },
  {
    id: 't3',
    quote: 'The celadon Rolls-Royce Ghost arrived immaculate for our sunset ceremony at One&Only The Palm. Calm, understated, and impeccably timed down to the minute.',
    name: 'Elena & Marcus Lindqvist',
    role: 'Private Wedding Guests, Stockholm',
    trip: 'Wedding Chauffeur · Palm Jumeirah',
  },
];

export const PARTNER_HOTELS = [
  'Burj Al Arab',
  'Atlantis The Royal',
  'Armani Hotel Dubai',
  'One&Only The Palm',
  'Bulgari Resort',
  'Address Downtown',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'dxb-terminal-3-guide',
    title: 'Navigating DXB Terminal 3: A Quiet Arrival Protocol',
    titleAr: 'دليل الوصول الهادئ عبر مطار دبي الدولي مبنى 3',
    category: 'Airport Guide',
    readTime: '4 min read',
    date: 'November 2026',
    excerpt: 'How private meet-and-greet coordination, live flight telemetry, and curbside staging cut your terminal-to-hotel transfer time in half.',
    image: '/src/assets/images/dubai_chauffeur_skyline_1796162313072.webp',
    content: [
      'Dubai International Airport Terminal 3 welcomes tens of thousands of long-haul guests every evening, yet your exit from the aircraft to Sheikh Zayed Road can remain remarkably serene.',
      'By sharing your flight code during reservation, our 24/7 dispatch tracks real-time gate assignments and immigration flow—staging your chauffeur at the closest priority bay precisely as you clear customs.',
      'For travellers arriving via private aviation into Al Maktoum (DWC) Jetex or ExecuJet terminals, our RTA-cleared diplomatic chauffeurs coordinate tarmac-adjacent pickups for zero waiting time.',
    ],
  },
  {
    id: 'difc-roadshow-etiquette',
    title: 'Designing Seamless DIFC & Abu Dhabi Investor Roadshows',
    titleAr: 'تخطيط جولات الأعمال التنفيذية بين DIFC وأبوظبي',
    category: 'Executive Mobility',
    readTime: '5 min read',
    date: 'October 2026',
    excerpt: 'Structuring multi-stop schedules across Downtown Dubai and ADGM with acoustic privacy, 5G connectivity, and zero-friction standby.',
    image: '/src/assets/images/hero_maybach_slate_1796162308229.webp',
    content: [
      'High-stakes institutional roadshows leave zero margin for parking delays or unfamiliar navigation between Gate Village towers and Abu Dhabi Global Market.',
      'Assigning a single Harmony Mobility Coordinator ensures your vehicle holds within three minutes of every lobby exit while cabin Wi-Fi and chilled refreshments remain uninterrupted between briefings.',
      'Our electric Mercedes EQS and BMW i7 executive sedans also help ESG-focused funds align ground mobility with corporate sustainability mandates.',
    ],
  },
  {
    id: 'dubai-architecture-drive',
    title: 'An Architectural Afternoon: Dubai by Private Chauffeur',
    titleAr: 'أمسية معمارية: استكشاف دبي بسيارة فاخرة مع سائق',
    category: 'Dubai Culture',
    readTime: '6 min read',
    date: 'September 2026',
    excerpt: 'From the calligraphy torus of Museum of the Future to the hushed travertine courtyards of Jumeirah Bay—our curated five-hour route.',
    image: '/src/assets/images/cabin_interior_detail_1796162311454.webp',
    content: [
      'Begin at 3:00 PM along Sheikh Zayed Road as low afternoon light catches the stainless-steel facade of Museum of the Future, before gliding toward the contemporary galleries of Alserkal Avenue.',
      'As dusk settles across the Persian Gulf, your chauffeur transitions smoothly onto Jumeirah Bay Island and Palm West Crescent, letting you step directly into dinner reservations without valet queues.',
    ],
  },
];

export const CHAUFFEUR_TEAM = [
  {
    name: 'Rashid Al-Nuaimi',
    role: 'Head of Chauffeur Protocol',
    experience: '14 Years · RTA Master Licensed',
    languages: 'AR / EN',
    bio: 'Former diplomatic motorcade lead overseeing our 40-point vehicle presentation and white-glove etiquette curriculum.',
  },
  {
    name: 'Vikram Deshmukh',
    role: 'Senior Executive Chauffeur',
    experience: '11 Years · VIP Aviation Specialist',
    languages: 'EN / HI / AR',
    bio: 'Specialist in DXB & DWC private aviation FBO arrivals and multi-day DIFC financial roadshows.',
  },
  {
    name: 'Andrei Volkov',
    role: 'Flagship Luxury Chauffeur',
    experience: '9 Years · Rolls-Royce & Maybach Certified',
    languages: 'RU / EN',
    bio: 'Dedicated to bespoke hotel concierges across Palm Jumeirah, Bulgari Resort, and private coastal estates.',
  },
];

export const FAQS = [
  {
    q: 'How early does my chauffeur arrive for pickup?',
    a: 'For city and hotel pickups, your chauffeur arrives and confirms positioning 15 minutes prior to your scheduled time. For DXB, DWC, and AUH arrivals, we monitor live flight data and include 60 minutes of complimentary waiting time after touchdown.',
  },
  {
    q: 'Are Salik tolls, fuel, and airport parking included in AED rates?',
    a: 'Yes. Every quote shown in our booking configurator and rate card is all-inclusive of fuel, UAE Salik highway tolls, airport parking fees, chilled refreshments, and 5% UAE VAT.',
  },
  {
    q: 'Can I modify or cancel my Dubai chauffeur booking?',
    a: 'All standard sedan, SUV, and van bookings include complimentary cancellation or rescheduling up to 6 hours before pickup. Rolls-Royce and Maybach ceremonial bookings offer free adjustments up to 24 hours ahead.',
  },
  {
    q: 'Do you provide transfers between Dubai and Abu Dhabi?',
    a: 'Yes. We operate 24/7 private intercity transfers between Dubai, Abu Dhabi, Zayed International Airport (AUH), Al Ain, Sharjah, Ras Al Khaimah, and Fujairah with both one-way and same-day return standby rates.',
  },
  {
    q: 'Are Harmony Chauffeur drivers licensed by Dubai RTA?',
    a: 'Every chauffeur holds an active Dubai Roads & Transport Authority (RTA) Limousine Permit, undergoes comprehensive background screening, defensive driving certification, and multilingual hospitality training.',
  },
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    reference: 'HMC-2026-4812',
    createdAt: '2026-11-28T09:15:00Z',
    status: 'upcoming',
    serviceType: 'Airport Transfer',
    pickup: 'Dubai International Airport (DXB) — Terminal 3 Arrivals',
    dropoff: 'Atlantis The Royal, Palm Jumeirah',
    date: '2026-12-09',
    time: '19:30',
    passengers: 2,
    luggage: 3,
    flightNumber: 'EK 004',
    vehicleId: 'mercedes-maybach-s680',
    vehicleName: 'Mercedes-Maybach S680',
    vehicleImage: '/src/assets/images/hero_maybach_slate_1796162308229.webp',
    extras: ['VIP Terminal Meet & Greet', 'Dedicated 5G Cabin Wi-Fi'],
    passengerName: 'Layla Al-Hashemi',
    passengerEmail: 'layla@harmonyguest.ae',
    passengerPhone: '+971 50 482 1900',
    paymentMethod: 'applepay',
    totalAed: 1200,
  },
  {
    reference: 'HMC-2026-3904',
    createdAt: '2026-11-12T14:40:00Z',
    status: 'completed',
    serviceType: 'Hourly Hire',
    pickup: 'DIFC Gate Village, Trade Centre',
    dropoff: 'Armani Hotel, Downtown Dubai',
    date: '2026-11-15',
    time: '10:00',
    hours: 4,
    passengers: 2,
    luggage: 1,
    vehicleId: 'mercedes-s-class',
    vehicleName: 'Mercedes-Benz S-Class S580',
    vehicleImage: '/src/assets/images/hero_sclass_silver_1796162307251.webp',
    extras: ['Artisanal Dates & Chilled Voss'],
    passengerName: 'Layla Al-Hashemi',
    passengerEmail: 'layla@harmonyguest.ae',
    passengerPhone: '+971 50 482 1900',
    paymentMethod: 'card',
    totalAed: 1400,
  },
];

export const COPY = {
  en: {
    nav: {
      home: 'Home',
      fleet: 'Fleet',
      services: 'Services',
      features: 'Features',
      contact: 'Contact',
      about: 'About',
      blog: 'Journal',
      account: 'My Bookings',
      book: 'Book Now',
    },
    hero: {
      words: {
        silver: 'arrive.',
        blue: 'elevate.',
        sage: 'journey.',
      },
      from: 'From',
      perHour: '/hr',
      bookNow: 'BOOK NOW',
      watchFilm: 'LUXURY • CHAUFFEUR • DUBAI • ',
      subtitle: 'Private RTA-licensed chauffeurs in Dubai. Whisper-quiet cabins, live flight tracking, available 24/7 across all Emirates.',
    },
    sections: {
      fleet: 'FLEET',
      services: 'SERVICES',
      feelComfort: 'Feel the comfort',
      howItWorks: 'HOW IT WORKS',
      testimonials: 'GUEST STORIES',
      partners: 'TRUSTED BY DUBAI CONCIERGES',
      finalCta: 'your ride awaits.',
    },
    specs: [
      { label: 'Service type', value: 'Chauffeur' },
      { label: 'Coverage', value: 'All UAE' },
      { label: 'Availability', value: '24/7' },
      { label: 'Vehicles', value: '50+' },
      { label: 'Languages', value: 'EN / AR / RU / HI' },
      { label: 'Feature', value: 'Live tracking' },
    ],
    steps: [
      { num: '01', title: 'Book in seconds', desc: 'Select your route or hourly duration, choose your preferred studio vehicle, and receive instant fixed AED pricing.' },
      { num: '02', title: 'Meet your chauffeur', desc: 'Receive chauffeur details and live tracking 60 minutes ahead. Flight delays are adjusted automatically.' },
      { num: '03', title: 'Arrive in style', desc: 'Settle into a pre-cooled cabin with chilled glass water, 5G Wi-Fi, and whisper-quiet passage across Dubai.' },
    ],
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      fleet: 'الأسطول',
      services: 'الخدمات',
      features: 'المزايا',
      contact: 'تواصل معنا',
      about: 'عن هارموني',
      blog: 'المجلة',
      account: 'حجوزاتي',
      book: 'احجز الآن',
    },
    hero: {
      words: {
        silver: 'وصول.',
        blue: 'ارتقاء.',
        sage: 'رحلة.',
      },
      from: 'ابتداءً من',
      perHour: '/ساعة',
      bookNow: 'احجز الآن',
      watchFilm: 'فخامة • سائق خاص • دبي • ',
      subtitle: 'سائقون مرخصون من هيئة الطرق والمواصلات في دبي. مقصورات فائقة الهدوء وتتبع مباشر للرحلات على مدار 24/7.',
    },
    sections: {
      fleet: 'الأسطول',
      services: 'الخدمات',
      feelComfort: 'اشعر بالراحة',
      howItWorks: 'كيف نعمل',
      testimonials: 'تجارب ضيوفنا',
      partners: 'شركاء الضيافة في دبي',
      finalCta: 'رحلتك بانتظارك.',
    },
    specs: [
      { label: 'نوع الخدمة', value: 'سائق خاص' },
      { label: 'التغطية', value: 'جميع الإمارات' },
      { label: 'التوفر', value: '24/7' },
      { label: 'المركبات', value: '+50' },
      { label: 'اللغات', value: 'AR / EN / RU / HI' },
      { label: 'الميزة', value: 'تتبع مباشر' },
    ],
    steps: [
      { num: '01', title: 'احجز بثوانٍ', desc: 'اختر وجهتك أو مدة الإيجار بالساعة، وحدد سيارتك الفاخرة مع تسعير ثابت وشفاف.' },
      { num: '02', title: 'التقِ بسائقك الخاص', desc: 'تصلك بيانات السائق ورابط التتبع المباشر مسبقاً مع تعديل تلقائي لمواعيد الطيران.' },
      { num: '03', title: 'انعم بوصول راقٍ', desc: 'استرخِ في مقصورة مبردة مع إنترنت 5G وضيافة مختارة طوال رحلتك في دبي.' },
    ],
  },
} as const;
