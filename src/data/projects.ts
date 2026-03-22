export interface Project {
  slug: string;
  name: string;
  tagline: string;
  location: string;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  rera: string;
  configs: string[];
  priceStarting: string;
  totalArea: string;
  totalFlats: string;
  possession: string;
  heroImage: string;
  images: string[];
  description: string;
  highlights: string[];
  amenities: string[];
  nearbyPlaces: { name: string; distance: string; time: string }[];
  floorPlans: { type: string; carpetArea: string; price: string; image: string }[];
}

export const projects: Project[] = [
  {
    slug: 'wakad-central-park',
    name: 'Wakad Central Park',
    tagline: 'Premium Living in the Heart of Wakad',
    location: 'Wakad, Pune',
    status: 'Ongoing',
    rera: 'P52100078270',
    configs: ['2 BHK', '3 BHK', 'Commercial'],
    priceStarting: '₹54 Lakh*',
    totalArea: '2.5 Acres',
    totalFlats: '120+',
    possession: 'December 2026',
    heroImage: '/assets/3D_WAKAD_-LR-1.1.jpg',
    images: [
      '/assets/6244-wani-wakad-birds-night-scaled.jpg',
      '/assets/6244-wani-wakad-eye-night-1-scaled.jpg',
      '/assets/6244-wani-wakad-A2-scaled.jpg',
      '/assets/6244_VIVEK-WANI-wakad_BEDROOM-INT_10.9.24-1.jpg',
      '/assets/6244_VIVEK-WANI-wakad_RESIDENTIAL-LOBBY-INT_18.2.25.jpg',
      '/assets/6244_VIVEK-WANI-WAKAD_OFFICE-FLOOR-EYE_8.1.25_.jpg',
    ],
    description: 'Wakad Central Park is a landmark residential and commercial project by Shree Venkateshwara Group, offering thoughtfully designed 2 BHK and 3 BHK apartments along with premium commercial spaces. Located in the thriving Wakad neighborhood, the project provides seamless connectivity to Hinjawadi IT Park, Mumbai-Pune Expressway, and all essential amenities.',
    highlights: [
      'Prime Wakad Location — 8 min from Hinjawadi IT Park',
      'RERA Registered Project',
      'Vastu-Compliant Layouts',
      'Earthquake-Resistant RCC Structure',
      'Premium Branded Fittings & Fixtures',
      'EV Charging Ready Parking',
    ],
    amenities: [
      'Swimming Pool', 'Clubhouse', 'Gymnasium', 'Landscaped Garden',
      'Kids Play Area', 'Jogging Track', '24/7 CCTV Security',
      'Power Backup', 'Rainwater Harvesting', 'Indoor Games Room',
      'Yoga & Meditation Area', 'EV Charging Station',
      'Multi-purpose Hall', 'Senior Citizen Area',
    ],
    nearbyPlaces: [
      { name: 'Hinjawadi IT Park', distance: '4.5 km', time: '8 min' },
      { name: 'Wakad Chowk', distance: '1.2 km', time: '3 min' },
      { name: 'D-Mart Wakad', distance: '1.8 km', time: '5 min' },
      { name: 'Ruby Hall Clinic', distance: '6 km', time: '12 min' },
      { name: 'Orchid International School', distance: '2 km', time: '5 min' },
      { name: 'Westend Mall', distance: '3.5 km', time: '8 min' },
      { name: 'Pune-Mumbai Expressway', distance: '5 km', time: '10 min' },
    ],
    floorPlans: [
      { type: '2 BHK Type A', carpetArea: '650 sq.ft.', price: '₹54 Lakh*', image: '/assets/1bhk-1-scaled.jpg' },
      { type: '3 BHK Type A', carpetArea: '950 sq.ft.', price: '₹78 Lakh*', image: '/assets/6244-VIVEK-WANI-FLAT-NO-504-3-BHK-WAKAD-NEW-Edited.png' },
      { type: 'Commercial', carpetArea: '350-1200 sq.ft.', price: 'On Request', image: '/assets/6244_VIVEK-WANI-WAKAD_OFFICE-FLOOR-EYE_8.1.25_-1.jpg' },
    ],
  },
  {
    slug: 'tulsi-kunj',
    name: 'Tulsi Kunj',
    tagline: 'Premium Apartments in Pimple Nilakh',
    location: 'Pimple Nilakh, Pune 411027',
    status: 'Ongoing',
    rera: 'P52100045678',
    configs: ['1 BHK', '2 BHK'],
    priceStarting: '₹38 Lakh*',
    totalArea: '1.2 Acres',
    totalFlats: '60+',
    possession: 'June 2027',
    heroImage: '/assets/V-007-scaled-e1756808487742.jpg',
    images: ['/assets/V-007-scaled-e1756808487742.jpg', '/assets/Screenshot-2025-08-25-at-9.33.53-e1756810102166.png'],
    description: 'Tulsi Kunj is a thoughtfully designed residential project that blends modern architecture with family living. The development offers spacious and well-planned 1 BHK and 2 BHK apartments with ample natural light, ventilation, and comfort in the prime locality of Pimple Nilakh.',
    highlights: [
      'Spacious Homes with Natural Light & Ventilation',
      'Prime Pimple Nilakh Location',
      'Modern Architecture Design',
      'Seamless Connectivity to Schools, Hospitals & IT Hubs',
      'Landscaped Gardens & Children\'s Play Area',
      'Secure Parking for All Units',
    ],
    amenities: ['Landscaped Garden', 'Secure Parking', '24/7 Security', 'Power Backup', 'Children\'s Play Area', 'CCTV Surveillance', 'Fitness Facilities', 'Intercom System'],
    nearbyPlaces: [
      { name: 'Pimple Nilakh Market', distance: '0.5 km', time: '2 min' },
      { name: 'Hinjawadi IT Park', distance: '7 km', time: '15 min' },
      { name: 'Symbiosis University', distance: '3 km', time: '8 min' },
      { name: 'Dange Chowk', distance: '2 km', time: '5 min' },
    ],
    floorPlans: [
      { type: '1 BHK', carpetArea: '475 sq.ft.', price: '₹38 Lakh*', image: '/assets/1bhk-1-scaled.jpg' },
      { type: '2 BHK', carpetArea: '939 sq.ft.', price: '₹52 Lakh*', image: '/assets/1bhk-1-scaled.jpg' },
      { type: '2 BHK - I', carpetArea: '939 sq.ft.', price: '₹55 Lakh*', image: '/assets/1bhk-1-scaled.jpg' },
    ],
  },
  {
    slug: 'snehal-apartment',
    name: 'Snehal Apartment',
    tagline: 'Spacious Homes with Modern Finishes in Wakad',
    location: 'Wakad, Pune',
    status: 'Completed',
    rera: 'P52100034567',
    configs: ['1 BHK', '2 BHK'],
    priceStarting: '₹32 Lakh*',
    totalArea: '0.8 Acres',
    totalFlats: '40+',
    possession: 'Delivered',
    heroImage: '/assets/Screenshot-2025-08-25-at-9.33.53-e1756810102166.png',
    images: ['/assets/Screenshot-2025-08-25-at-9.33.53-e1756810102166.png', '/assets/V-007-scaled-e1756808487742.jpg'],
    description: 'Snehal Apartment is a completed residential project offering spacious 1 & 2 BHK homes with modern finishes, premium amenities and excellent connectivity. Every layout is thoughtfully planned to maximise sunlight, ventilation, and comfort with an emphasis on volume, space, and proportion.',
    highlights: [
      'Completed & Ready to Move In — All Units Sold',
      'Wakad Prime Location — Excellent Connectivity',
      'Maximum Sunlight & Ventilation',
      'Premium Fittings & Modern Finishes',
      'Elegant Design with Comfort & Functionality',
      'Terrace with Every Unit',
    ],
    amenities: ['Secure Parking', '24/7 Security', 'Power Backup', 'Landscaped Garden', 'CCTV Surveillance', 'Intercom System'],
    nearbyPlaces: [
      { name: 'Wakad Chowk', distance: '1 km', time: '3 min' },
      { name: 'Hinjawadi IT Park', distance: '5 km', time: '12 min' },
      { name: 'Mumbai-Pune Expressway', distance: '4 km', time: '10 min' },
    ],
    floorPlans: [
      { type: '1 BHK', carpetArea: '475 sq.ft.', price: 'Sold Out', image: '/assets/1bhk-1-scaled.jpg' },
      { type: '2 BHK - I', carpetArea: '597 sq.ft.', price: 'Sold Out', image: '/assets/1bhk-1-scaled.jpg' },
      { type: '2 BHK - II', carpetArea: '623 sq.ft.', price: 'Sold Out', image: '/assets/1bhk-1-scaled.jpg' },
      { type: '2 BHK - III', carpetArea: '625 sq.ft.', price: 'Sold Out', image: '/assets/1bhk-1-scaled.jpg' },
    ],
  },
];

export const services = [
  {
    slug: 'builders-developers',
    title: 'Builders & Developers',
    icon: 'Building2',
    description: 'Premium residential and commercial projects built with excellence and delivered on time.',
    fullDescription: 'With over 20 years of experience in real estate development, SVG has established itself as a trusted name in Pune\'s competitive market. We specialize in creating premium residential apartments and commercial spaces that blend modern design with practical functionality.',
  },
  {
    slug: 'construction-support',
    title: 'End-to-End Construction',
    icon: 'HardHat',
    description: 'Complete construction services from foundation to finishing, backed by 20+ years of engineering expertise.',
    fullDescription: 'Our construction services cover the entire lifecycle of building development. From site preparation and foundation work to structural construction and finishing touches, our experienced team ensures every project meets the highest quality standards.',
  },
  {
    slug: 'fire-suppression',
    title: 'Fire Suppression Systems',
    icon: 'Flame',
    description: 'State-of-the-art fire safety solutions including sprinklers, alarms, and suppression systems.',
    fullDescription: 'Safety is paramount in every SVG project. We design and install comprehensive fire suppression systems that meet all regulatory requirements and provide peace of mind to residents and business owners.',
  },
  {
    slug: 'utilities-installation',
    title: 'Utilities Installation',
    icon: 'Zap',
    description: 'Professional electrical, plumbing, and HVAC installation services with premium materials.',
    fullDescription: 'Our utilities installation team handles all aspects of building services — from electrical wiring and plumbing systems to HVAC installation. We use only premium-grade materials and follow strict safety protocols.',
  },
  {
    slug: 'premium-finishing',
    title: 'Premium Finishing',
    icon: 'Paintbrush',
    description: 'High-quality finishing work including Italian marble flooring, modular kitchens, and designer bathrooms.',
    fullDescription: 'The finishing touches define a premium home. Our finishing services include Italian marble flooring, designer bathroom fittings, modular kitchen installations, and premium paint applications.',
  },
  {
    slug: 'interior-design',
    title: 'Interior Design',
    icon: 'Palette',
    description: 'Transform your space with our professional interior design services — from concept to execution.',
    fullDescription: 'Our interior design team creates stunning living and working spaces that reflect your personality and lifestyle. From contemporary minimalism to classic elegance, we bring your vision to life.',
  },
];

export const testimonials = [
  {
    name: 'Rajesh Sharma',
    project: 'Wakad Central Park',
    rating: 5,
    quote: 'SVG delivered exactly what they promised. The construction quality is top-notch, and the amenities are world-class. Our family is thrilled with our new 3 BHK home.',
    image: '/assets/DDgxzhxc_400x400.jpg',
  },
  {
    name: 'Priya Kulkarni',
    project: 'Tulsi Kunj',
    rating: 5,
    quote: 'As a first-time home buyer, I was nervous about the process. SVG made everything transparent and smooth. The RERA compliance gave me confidence, and the final product exceeded expectations.',
    image: '/assets/V-007-scaled-e1756808487742.jpg',
  },
  {
    name: 'Amit Deshmukh',
    project: 'Wakad Central Park',
    rating: 5,
    quote: 'The location of Wakad Central Park is unbeatable — just 8 minutes from Hinjawadi. The floor plans are spacious and the pricing is very competitive for the quality offered.',
    image: '/assets/IMG_6990.jpg',
  },
  {
    name: 'Sneha Patil',
    project: 'Snehal Apartment',
    rating: 4,
    quote: 'We purchased a 2 BHK in Snehal Apartment and have been living here for 2 years now. The maintenance is excellent and the neighborhood is very peaceful.',
    image: '/assets/image1.jpg',
  },
];

export const stats = [
  { label: 'Years of Experience', value: 20, suffix: '+', icon: 'Calendar' },
  { label: 'Happy Families', value: 1000, suffix: '+', icon: 'Users' },
  { label: 'Projects Completed', value: 10, suffix: '+', icon: 'Building' },
  { label: 'Sq. Ft. Delivered', value: 5, suffix: ' Lakh+', icon: 'Maximize' },
];

export const partnerLogos = [
  { name: 'Tata Projects', image: '/assets/Tata-Projects-logo-media-kit.png' },
  { name: 'Kunal Group', image: '/assets/kunal_group_logo.jpeg' },
  { name: 'Pride Purple', image: '/assets/pride-purple-properties-logo.jpeg.webp' },
];
