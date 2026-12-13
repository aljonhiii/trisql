export interface NavItem {
  id: string;
  label: string;
  slideIndex: number;
}

export interface ApproachItem {
  number: string;
  title: string;
  detail: string;
}

export interface PortfolioCard {
  id: string;
  tagTop: string;
  tagBottom: string;
  title: string;
  description: string;
  bgColor: string;
  url?: string;
  linkLabel?: string;
  photoSrc: string;
  photoAlt: string;
  photoContain?: boolean;
}

export interface StrengthPrinciple {
  id: string;
  text: string;
  offsetClass: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tagline: string;
  portfolioUrl: string;
  portfolioLabel: string;
  image: string;
  highlights: { label: string; text: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', slideIndex: 0 },
  { id: 'about', label: 'About Us', slideIndex: 1 },
  { id: 'approach', label: 'Our Approach', slideIndex: 2 },
  { id: 'portfolio', label: 'Portfolio', slideIndex: 3 },
];

export const SLIDE_LABELS = [
  'Home',
  'About Us',
  'Our Approach',
  'Portfolio',
  'Principles',
  'Leadership',
  'Connect',
];

export const ABOUT_METRICS = [
  { value: 12, prefix: '', suffix: '+', label: 'Shipped web, ML & campus systems' },
  { value: 25, prefix: '', suffix: '+', label: 'Core engineering technologies' },
  { value: 3, prefix: '', suffix: '', label: 'WMSU CS co-founders' },
];

export const APPROACH_PILLARS: ApproachItem[] = [
  {
    number: '01',
    title: 'Credibility Grounded in Structured Resource Evaluation',
    detail: 'Through SapienTrina, TRISQL helps students vet online articles, citations, and academic sources with confidence.',
  },
  {
    number: '02',
    title: 'Collaborative Systems Built Beyond Solo Studying',
    detail: 'Engineering real-world campus portals, shared study workspaces, and full-stack software tailored to student workflows.',
  },
  {
    number: '03',
    title: 'Engaging and Gamified Across Every Learning Milestone',
    detail: 'Uniting clean interface craftsmanship with interactive mechanics that sustain motivation throughout every semester.',
  },
  {
    number: '04',
    title: 'A Foundation Built on Student Innovation at WMSU',
    detail: 'Born at Western Mindanao State University in Zamboanga City under the Wadhwani Foundation Venture Viability program.',
  },
];

export const PORTFOLIO_CARDS: PortfolioCard[] = [
  {
    id: 'aljon-portfolio',
    tagTop: 'ALJON REYES',
    tagBottom: 'FULL-STACK & MOBILE',
    title: 'Aljon V. Reyes Portfolio',
    description:
      'PHP, MySQL, Node.js, React Native & Three.js developer. Built the Smartphone Addiction Prediction System (Django ML), Zamboanga Tour Guide Booking System, ERP Help Desk Ticketing System, and SJSFI RFID Library Attendance System.',
    bgColor: '#787878',
    url: 'https://aljonreyes-portfolio.freedev.app/?i=1',
    linkLabel: 'View Live Portfolio',
    photoSrc: '/images/portfolio-aljon.png',
    photoAlt: 'Live preview of Aljon V. Reyes software engineering portfolio',
  },
  {
    id: 'neithan-portfolio',
    tagTop: 'NEITHAN GULA',
    tagBottom: 'BACKEND & MOTION',
    title: 'Neithan B. Gula Portfolio',
    description:
      '"Logic Meets Motion" — C++, Python, PHP, Node.js, Express, MySQL & Kotlin developer at WMSU CCS. Creator of the Student Clearance System, RoBai (Robot Buddy) social game, and interactive Pokedex API explorer.',
    bgColor: '#4E392E',
    url: 'https://nitanportfolio.netlify.app/',
    linkLabel: 'View Live Portfolio',
    photoSrc: '/images/portfolio-neithan.png',
    photoAlt: 'Live preview of Neithan Deniel B. Gula developer portfolio',
  },
  {
    id: 'johan-portfolio',
    tagTop: 'JOHAN BUENAVENTURA',
    tagBottom: 'BACKEND & ARCHITECTURE',
    title: 'Johan C Buenaventura Resume',
    description:
      'Full-stack & backend architect spanning 25+ technologies across React, TypeScript, Node.js, PHP 8, MariaDB & Django. Built HugaTiera, WMSU Student Registration System, Enterprise Document Tracking System (EDTS), and NeoStudy Whisper Local.',
    bgColor: '#97A8BB',
    url: 'https://johan-resume.page.gd/',
    linkLabel: 'View Live Portfolio',
    photoSrc: '/images/portfolio-johan.png',
    photoAlt: 'Live preview of Johan C Buenaventura full-stack developer resume and portfolio',
  },
  {
    id: 'sapientrina-venture',
    tagTop: 'SAPIENTRINA',
    tagBottom: 'TRISQL FLAGSHIP',
    title: 'SapienTrina Learning Platform',
    description:
      'TRISQL’s flagship venture viability initiative under the Wadhwani Foundation—helping students evaluate online resources and study collaboratively through reliable sources, gamification, and peer review.',
    bgColor: '#C29E77',
    photoSrc: '/images/trisql-prism.jpg',
    photoAlt: 'TRISQL iridescent geometric crystal brand visual',
    photoContain: true,
  },
];

export const STRENGTH_PRINCIPLES: StrengthPrinciple[] = [
  {
    id: 'p1',
    text: 'First-hand Computer Science engineering experience means we build systems that solve real campus challenges.',
    offsetClass: 'md:mt-0',
  },
  {
    id: 'p2',
    text: 'Reliable online resource evaluation paired with collaborative study spaces for genuine student alignment.',
    offsetClass: 'md:mt-16',
  },
  {
    id: 'p3',
    text: 'Gamified momentum and rapid full-stack execution from prototype to deployment at every stage.',
    offsetClass: 'md:mt-32',
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: 'aljon',
    name: 'Aljon V. Reyes',
    role: 'Co-Founder • Full-Stack & App Developer',
    tagline: 'Transforming ideas into practical digital experiences through web, mobile, and creative tech.',
    portfolioUrl: 'https://aljonreyes-portfolio.freedev.app/?i=1',
    portfolioLabel: 'Portfolio',
    image: '/images/team-aljon.jpg',
    highlights: [
      {
        label: 'Academic Track',
        text: 'BS Computer Science (Application Development), Western Mindanao State University (WMSU).',
      },
      {
        label: 'Core Stack',
        text: 'PHP, JavaScript, MySQL, Node.js, React Native, Express REST APIs, and Three.js / WebGL.',
      },
      {
        label: 'Selected Works',
        text: 'Smartphone Addiction Prediction System (Django ML), Zamboanga Tour Guide Booking System, and ERP Help Desk.',
      },
      {
        label: 'Deployed Hardware/Software',
        text: 'Built and deployed the RFID School Library Attendance System at Saint Joseph School Foundation Inc.',
      },
    ],
  },
  {
    id: 'johan',
    name: 'Johan C Buenaventura',
    role: 'Co-Founder • Full-Stack & Backend Architect',
    tagline: 'Building clean, reliable multi-tier systems, database architectures, and privacy-first AI tools.',
    portfolioUrl: 'https://johan-resume.page.gd/',
    portfolioLabel: 'Portfolio',
    image: '/images/team-johan.jpg',
    highlights: [
      {
        label: 'Academic Track',
        text: 'BS Computer Science & ACT Application Development, Western Mindanao State University (WMSU).',
      },
      {
        label: 'Core Stack',
        text: 'React, TypeScript, Node.js, Express, PHP 8, MariaDB/MySQL, Django, Flask, JWT Auth & Tailwind CSS.',
      },
      {
        label: 'Selected Works',
        text: 'HugaTiera Local Marketplace, WMSU Student Registration System (RBAC + Audit), and Enterprise DTS.',
      },
      {
        label: 'AI & Systems Craft',
        text: 'Created NeoStudy Whisper Local (offline Chrome MV3 + Faster-Whisper) and ML price classifiers.',
      },
    ],
  },
  {
    id: 'neithan',
    name: 'Neithan B. Gula',
    role: 'Co-Founder • Backend & Interactive Developer',
    tagline: 'Logic meets motion—building the engines that make the web run and interactive experiences play.',
    portfolioUrl: 'https://nitanportfolio.netlify.app/',
    portfolioLabel: 'Portfolio',
    image: '/images/team-neithan.jpg',
    highlights: [
      {
        label: 'Academic Track',
        text: 'BS Computer Science, College of Computing Studies, Western Mindanao State University (WMSU).',
      },
      {
        label: 'Core Stack',
        text: 'C++, Python, PHP, Node.js, Express, MySQL, EJS, Kotlin, XML, Tailwind CSS, and UI Design.',
      },
      {
        label: 'Campus Systems',
        text: 'Built the WMSU CCS Student Clearance System digitizing semester signatures and student records.',
      },
      {
        label: 'Interactive & Gamification',
        text: 'Designed RoBai (Robot Buddy) collaborative game concepts—fueling SapienTrina’s gamified study loops.',
      },
    ],
  },
];
