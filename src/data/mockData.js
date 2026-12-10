/**
 * Emahlen Suites - Centralized Mock Data
 * Structured for easy future migration to Firebase Firestore.
 */

// Helper function to format currency as Nigerian Naira (e.g. ₦60,000)
export const formatNaira = (amount) => {
  const num = typeof amount === 'number' && !isNaN(amount) ? amount : (Number(amount) || 0);
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(num);
};

export const siteConfig = {
  name: 'Emahlen Suites',
  // Canonical production origin. Override with VITE_SITE_URL at build time if the domain changes.
  url: 'https://emahlensuites.com',
  tagline: 'Timeless Luxury & Regal Comfort in the Heart of Awka',
  address:
    'Off Kwata Junction, before Solution Fun City, along the Enugu-Onitsha Expressway (near the Kwata Junction flyover), Awka, Anambra State, Nigeria',
  phones: [
    '+234 814 042 9812',
    '+234 707 444 1664',
    '+234 703 686 7050',
  ],
  email: 'info@emahlensuites.com',
  whatsapp: '2348140429812',
  bankName: 'Access Bank',
  accountName: 'Emahlen Suites',
  accountNumber: '1234567890',
  instagram: 'https://www.instagram.com/emahlensuitesawka/',
  facebook: 'https://www.facebook.com/p/Emahlensuitesawka-61560760221244/',
  developer: {
    name: 'AnsTech',
    url: 'https://anstech.vercel.app',
  },
  logoUrl: 'https://i.ibb.co/1GHhnmH9/Logo-1.jpg',
  heroImageUrl: 'https://i.ibb.co/rfTwqBrP/HOTEL-BUILDIMG-1.jpg',
  videoTourUrl: 'https://vimeo.com/1241206111',
};

export const trustBadges = [
  {
    id: 'location',
    title: 'Prime Awka Location',
    subtitle: 'By Kwata Junction Flyover & Solution Fun City',
    icon: 'MapPin',
  },
  {
    id: 'rooms',
    title: 'Luxury to Budget Rooms',
    subtitle: 'Tailored from Executive Suites to Budget Options',
    icon: 'Crown',
  },
  {
    id: 'security',
    title: 'Secure Online Payment',
    subtitle: 'Direct booking & transparent local rates',
    icon: 'ShieldCheck',
  },
  {
    id: 'desk',
    title: '24/7 Front Desk & Concierge',
    subtitle: 'Uncompromising security and attentive service',
    icon: 'Clock',
  },
];

export const rooms = [
  {
    id: 'standard-room',
    name: 'Standard Room',
    category: 'Budget',
    pricePerNight: 60000,
    capacity: 2,
    bedType: 'Queen Bed',
    sizeSqM: 26,
    shortDescription:
      'A cozy, thoughtfully designed room featuring plush bedding, high-speed Wi-Fi, and serene ambient lighting—ideal for solo guests and budget-conscious travelers.',
    amenities: [
      'High-Speed Wi-Fi',
      'Air Conditioning',
      'Flat-Screen Smart TV',
      'En-suite Bathroom & Water Heater',
      'Work Desk & Chair',
      'Complimentary Bottled Water',
      'Daily Housekeeping',
      '24/7 Power Supply',
    ],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Business',
    pricePerNight: 80000,
    capacity: 2,
    bedType: 'King Bed',
    sizeSqM: 34,
    shortDescription:
      'Spacious and refined with a dedicated executive workspace, premium mattress, and tranquil city-facing views crafted for corporate leaders.',
    amenities: [
      'High-Speed Wi-Fi',
      'Individual Climate AC',
      '50" Ultra HD Smart TV with DSTV',
      'En-suite Luxury Shower',
      'Executive Workstation',
      'In-Room Mini Refrigerator',
      'Electric Kettle & Tea Station',
      'Breakfast Option Available',
      '24/7 Room Service',
    ],
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    category: 'Business',
    pricePerNight: 90000,
    capacity: 2,
    bedType: 'King Bed',
    sizeSqM: 38,
    shortDescription:
      'An upgraded sanctuary appointed with rich timber finishes, an executive workstation, plush King bed, and tranquil garden or pool views.',
    amenities: [
      'High-Speed Fiber Wi-Fi',
      'Whisper-Quiet Climate AC',
      '55" Ultra HD Smart TV with Satellite DSTV',
      'En-Suite Luxury Bath & Rain Shower',
      'Executive Desk & Ergonomic Armchair',
      'Complimentary Bottled Water & Coffee Station',
      'Mini Bar & Refrigerator',
      'Complimentary Morning Breakfast',
      '24/7 Power Supply & Security',
    ],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'mini-suite',
    name: 'Mini Suite',
    category: 'Luxury',
    pricePerNight: 100000,
    capacity: 3,
    bedType: 'California King Bed',
    sizeSqM: 48,
    shortDescription:
      'An expansive suite offering a separate sitting lounge, bespoke gold-accented decor, and top-tier amenities for high-profile stays.',
    amenities: [
      'Dedicated Living Lounge Area',
      'California King Bed with Down Pillows',
      'High-Speed Fiber Wi-Fi',
      'Twin 55" Smart TVs',
      'Marble Bathroom with Soaking Tub',
      'Complimentary Gourmet Breakfast',
      'In-Room Safe & Refrigerator',
      'VIP Concierge Assistance',
      'Free Access to Pool & Gym',
    ],
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'double-suite',
    name: 'Double Suite',
    category: 'Luxury',
    pricePerNight: 160000,
    capacity: 4,
    bedType: 'Two King Beds / Dual Chambers',
    sizeSqM: 65,
    shortDescription:
      'Dual master suites connected by a majestic private living hall. Ideal for families, delegates, or entourage traveling together.',
    amenities: [
      'Two Separate Master Bedrooms',
      'Grand Private Parlor & Dining Nook',
      'Two Luxury En-Suite Bathrooms',
      'Complimentary Breakfast for 4',
      'High-Speed Fiber Wi-Fi',
      'Smart TVs in Every Room',
      'Personal Butler on Request',
      'Poolside Cabana Reservation',
      'Complimentary Airport / Transit Chauffeur',
    ],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'apartment',
    name: 'Apartment',
    category: 'Luxury',
    pricePerNight: 200000,
    capacity: 5,
    bedType: 'Multiple King & Queen Bedrooms',
    sizeSqM: 92,
    shortDescription:
      'A fully furnished presidential residential apartment with state-of-the-art kitchen, dining suite, expansive terrace, and utmost privacy.',
    amenities: [
      'Fully Fitted Modern Kitchen & Cookware',
      'Expansive Living & Dining Salon',
      'Multiple Bedrooms & Luxury Baths',
      'Dedicated Chauffeur & Security Space',
      'Chef-on-Demand Availability',
      'Smart Home Lighting & Sound',
      'Complimentary Full Breakfast & Fruit Baskets',
      'Private Bar & Espresso Machine',
      'Unlimited High-Speed Internet',
    ],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
];

export const services = [
  {
    id: 'restaurant',
    title: 'Restaurant',
    iconName: 'UtensilsCrossed',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    description:
      'Exquisite fine dining blending authentic Nigerian delicacies, Eastern local specialties, and Continental favorites.',
  },
  {
    id: 'bar',
    title: 'Bar & Lounge',
    iconName: 'Wine',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    description:
      'Handcrafted signature cocktails, top-shelf whiskies, vintage wines, and chilled champagne in an intimate atmosphere.',
  },
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    iconName: 'Waves',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    description:
      'A sparkling outdoor swimming pool bordered by sun loungers and cabanas for refreshing daytime and evening leisure.',
  },
  {
    id: 'gym',
    title: 'Fitness Gym',
    iconName: 'Dumbbell',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    description:
      'Modern cardiovascular and strength-training equipment to maintain your health regimen throughout your visit.',
  },
  {
    id: 'spa',
    title: 'Luxury Spa',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    description:
      'Therapeutic body massages, aromatherapy, and restorative wellness rituals delivered by licensed therapists.',
  },
  {
    id: 'salon',
    title: 'Executive Salon',
    iconName: 'Scissors',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    description:
      'Full-service hair styling, grooming, manicures, and pedicures ensuring you step out looking immaculate.',
  },
  {
    id: 'laundry',
    title: 'Express Laundry',
    iconName: 'Shirt',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80',
    description:
      'Same-day professional dry cleaning, pressing, and delicate garment care delivered straight to your room.',
  },
  {
    id: 'wifi',
    title: 'High-Speed Wi-Fi',
    iconName: 'Wifi',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    description:
      'Uninterrupted fiber broadband throughout all rooms, suites, conference zones, and public lounges.',
  },
];

export const gallery = [
  {
    id: 'gal-wa-1',
    url: 'https://i.ibb.co/bR3g6nKw/Whats-App-Image-2026-10-30-at-9-10.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Emahlen Suites Architectural Landmark & Front View',
    aspect: 'wide',
  },
  {
    id: 'gal-wa-2',
    url: 'https://i.ibb.co/gZqm9nvb/Whats-App-Image-2026-10-30-at-9-10-31-AM.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Emahlen Suites Grand Entrance & Welcoming Facade',
    aspect: 'square',
  },
  {
    id: 'gal-wa-3',
    url: 'https://i.ibb.co/spmkFfyy/Whats-App-Image-2026-10-30-at-9-10-32-AM.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Luxury Suites & Executive Chambers Interior',
    aspect: 'tall',
  },
  {
    id: 'gal-wa-4',
    url: 'https://i.ibb.co/7tMLS8fp/Whats-App-Image-2026-10-30-at-9-10-32.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Serene Suite Layout & Elegant Chamber Finishing',
    aspect: 'wide',
  },
  {
    id: 'gal-wa-5',
    url: 'https://i.ibb.co/prBqhJMW/Whats-App-Image-2026-10-30-at-9-10-33f-AM.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Presidential Apartment & Grand Living Space',
    aspect: 'square',
  },
  {
    id: 'gal-wa-6',
    url: 'https://i.ibb.co/bjK1pszV/Whats-App-Image-2026-10-30-at-9-10-34-AM.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Executive Double Suite Bedroom Elegance',
    aspect: 'tall',
  },
  {
    id: 'gal-wa-7',
    url: 'https://i.ibb.co/DH3BRSPq/Whats-App-Image-2026-10-30-at-9-10-34-AMdf.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Hotel Grounds, Grounds Atmosphere & Walkway',
    aspect: 'wide',
  },
  {
    id: 'gal-wa-8',
    url: 'https://i.ibb.co/WvB0mVRn/Whats-App-Image-2026-10-30-at-9-10-35-AMnf.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Comfort & Opulent Furnishings at Emahlen Suites',
    aspect: 'square',
  },
  {
    id: 'gal-wa-9',
    url: 'https://i.ibb.co/qLk5sm4d/Whats-App-Image-2026-10-30-at-dd9-10-33-AM.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Hospitality Venues & Serene Ambience',
    aspect: 'tall',
  },
  {
    id: 'gal-1',
    url: 'https://i.ibb.co/rfTwqBrP/HOTEL-BUILDIMG-1.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Emahlen Suites Exterior Splendor at Awka',
    aspect: 'wide',
  },
  {
    id: 'gal-pool',
    url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
    fallbackUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Outdoor Swimming Pool & Relaxing Sunbeds',
    aspect: 'wide',
  },
  {
    id: 'gal-restaurant',
    url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
    fallbackUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Fine Dining Restaurant & Culinary Showcase',
    aspect: 'tall',
  },
  {
    id: 'gal-logo',
    url: 'https://i.ibb.co/1GHhnmH9/Logo-1.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    caption: 'Emahlen Suites Official Brand Emblem',
    aspect: 'square',
  },
];
