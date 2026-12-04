import rupeshPortrait from '../assets/images/rupesh-photo.jpg';
import apexStudioImg from '../assets/images/venture_apex_studio_1796357461301.jpg';
import shadowSuspectsImg from '../assets/images/venture_shadow_suspects_1796357463271.jpg';
import checkmateSwipeImg from '../assets/images/venture_checkmate_swipe_1796357462916.jpg';
import dropTreckImg from '../assets/images/venture_drop_treck_1796357463636.jpg';
import apexOsImg from '../assets/images/venture_apex_os_1796357463913.jpg';

export type VentureCategory = 'all' | 'company' | 'games' | 'commerce';

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  group: 'technology' | 'business';
}

export interface GoalItem {
  number: string;
  title: string;
  description: string;
}

export interface VentureItem {
  id: string;
  index: string;
  category: Exclude<VentureCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  details: string;
  focusAreas: string[];
  attributes: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copyable?: boolean;
}

export interface SocialLinkItem {
  id: 'facebook' | 'instagram' | 'linkedin' | 'x' | 'youtube' | 'reddit';
  name: string;
  handle: string;
  url: string;
}

export const PROFILE = {
  name: 'Rupesh Huamagain',
  firstName: 'Rupesh',
  lastName: 'Huamagain',
  monogram: 'RH.',
  role: 'Creator of Apex',
  eyebrow: 'CREATOR OF APEX · TECHNOLOGY & ENTREPRENEURSHIP',
  location: 'Nepal',
  tagline: 'Think Beyond. Build Bigger.',
  heroIntro:
    "I'm Rupesh Huamagain, creator of Apex, a technology enthusiast and aspiring entrepreneur passionate about building useful digital products, mobile apps, games, and AI-powered solutions.",
  heroNote: 'Building ideas into technology that solves real-world problems.',
  portrait: rupeshPortrait,
  portraitAlt: 'Rupesh Huamagain',
  cvDownloadPath: './Rupesh_Huamagain_CV.pdf',
  aboutParagraphs: [
    "I'm Rupesh Huamagain, the creator of Apex, a technology enthusiast, and an aspiring entrepreneur.",
    "I'm passionate about building innovative digital products, mobile applications, games, and AI-powered solutions.",
    'My vision is to develop Apex into a technology company that creates useful products and solves real-world problems.',
    'I want to grow Apex into a successful global business by bringing entrepreneurship and technology together.',
  ],
  longView:
    'Build something meaningful, create innovative technology, and grow Apex into a successful global company.',
  personalVisionTitle: 'Grow Apex into a global technology company',
  personalVision:
    'Build useful products, solve real-world problems, and grow a successful global business.',
  education: {
    kicker: 'Academic focus',
    title: 'Undergraduate Business Studies Aspirant',
    summary:
      'Exploring the business disciplines that will support my technology ventures. Interested in Business Administration, Management, Marketing, Entrepreneurship, and Technology.',
    areas: [
      'Business Administration',
      'Management',
      'Marketing',
      'Entrepreneurship',
      'Technology',
    ],
  },
};

export const HERO_HIGHLIGHTS = [
  {label: 'Core Ventures', value: '05'},
  {label: 'Capabilities', value: '08'},
  {label: 'Primary Focus', value: 'Product & AI'},
  {label: 'Based In', value: 'Nepal'},
];

export const SKILLS: SkillItem[] = [
  {
    id: 'ai-apps',
    title: 'AI-powered application development',
    description: 'Digital applications that use AI to deliver practical value.',
    group: 'technology',
  },
  {
    id: 'mobile-games',
    title: 'Mobile game development',
    description: 'Mobile experiences built around play, competition, and connection.',
    group: 'technology',
  },
  {
    id: 'software-web',
    title: 'Software and web development',
    description: 'Digital products and software experiences for real needs.',
    group: 'technology',
  },
  {
    id: 'ai-automation',
    title: 'AI automation solutions',
    description: 'Applying automation to simplify work and solve practical problems.',
    group: 'technology',
  },
  {
    id: 'business-dev',
    title: 'Business development and entrepreneurship',
    description: 'Building and growing technology-focused business ideas.',
    group: 'business',
  },
  {
    id: 'product-mgmt',
    title: 'Digital product management',
    description: 'Shaping products from an idea toward useful outcomes.',
    group: 'business',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce and online business',
    description: 'Exploring digital commerce and online business opportunities.',
    group: 'business',
  },
  {
    id: 'tech-research',
    title: 'Technology research and innovation',
    description: 'Researching emerging technology and where it can make a difference.',
    group: 'business',
  },
];

export const BUILD_GOALS: GoalItem[] = [
  {
    number: '01',
    title: 'Useful digital products',
    description: 'Create software, mobile applications, and games that people can use.',
  },
  {
    number: '02',
    title: 'Real-world solutions',
    description: 'Use technology to solve meaningful problems for people and businesses.',
  },
  {
    number: '03',
    title: 'AI-powered innovation',
    description: 'Explore AI solutions and automation as part of a growing technology business.',
  },
];

export const VENTURES: VentureItem[] = [
  {
    id: 'apex',
    index: '01',
    category: 'company',
    categoryLabel: 'Technology Company',
    title: 'Apex',
    summary:
      'A technology company focused on building useful digital products, software, and AI-powered businesses.',
    details:
      'Apex serves as the umbrella venture uniting product engineering, applied AI research, and digital business execution. Designed to incubate practical software tools, consumer mobile experiences, and operational platforms with global reach.',
    focusAreas: [
      'Practical AI-powered software for everyday workflows',
      'Scalable consumer and business product incubation',
      'Bridging product design with disciplined business strategy',
    ],
    attributes: ['Digital products', 'Software', 'AI-powered businesses'],
    image: apexStudioImg,
    imageAlt: 'Apex technology company studio workstation displaying geometric software layers',
    featured: true,
  },
  {
    id: 'shadow-suspects',
    index: '02',
    category: 'games',
    categoryLabel: 'Mobile Game',
    title: 'Shadow Suspects',
    summary: 'A multiplayer social-deduction mobile game.',
    details:
      'Built around tension, observation, and fast-paced social interaction, Shadow Suspects challenges players to read motives, coordinate objectives, and uncover hidden roles in quick mobile sessions.',
    focusAreas: [
      'Real-time multiplayer social deduction loops',
      'Compact mobile-first session pacing',
      'Atmospheric nocturnal visual direction',
    ],
    attributes: ['Multiplayer', 'Social deduction', 'Mobile'],
    image: shadowSuspectsImg,
    imageAlt: 'Shadow Suspects nocturnal architectural hall illustration',
  },
  {
    id: 'checkmate-swipe',
    index: '03',
    category: 'games',
    categoryLabel: 'Mobile Game',
    title: 'Checkmate Swipe',
    summary: 'A modern chess-inspired mobile gaming experience.',
    details:
      'Checkmate Swipe reimagines tactical chess decisions for intuitive touch play, emphasizing rapid pattern recognition, clean visual clarity, and engaging progression on mobile.',
    focusAreas: [
      'Touch-native gesture interaction model',
      'Tactical board clarity without visual clutter',
      'Accessible entry for casual and strategic players',
    ],
    attributes: ['Chess-inspired', 'Mobile gaming'],
    image: checkmateSwipeImg,
    imageAlt: 'Sculptural titanium and matte black chess pieces on a dark slate board',
  },
  {
    id: 'drop-treck',
    index: '04',
    category: 'commerce',
    categoryLabel: 'Shopping Intelligence',
    title: 'Drop Treck',
    summary:
      'A platform designed to track price drops and help people time their purchases.',
    details:
      'Drop Treck brings clarity to online shopping by monitoring price fluctuations over time, surfacing genuine discounts, and helping buyers purchase at the right moment without guesswork.',
    focusAreas: [
      'Historical price trend visibility and drop signals',
      'Focused purchase-timing alerts for online shoppers',
      'Clean comparison across commerce listings',
    ],
    attributes: ['Price tracking', 'E-commerce', 'Shopping'],
    image: dropTreckImg,
    imageAlt: 'Isometric studio display showing translucent price trend analytics cards',
  },
  {
    id: 'apex-os',
    index: '05',
    category: 'company',
    categoryLabel: 'Company Management Platform',
    title: 'Apex OS',
    summary:
      'A centralized platform for managing company finances, employees, projects, applications, and business analytics.',
    details:
      'Apex OS is conceived as an integrated internal operating environment connecting financial tracking, team coordination, project execution, application oversight, and clear operational analytics in one workspace.',
    focusAreas: [
      'Unified visibility across finances, people, and projects',
      'Application portfolio tracking in a single workspace',
      'Decision-ready business analytics without fragmented tools',
    ],
    attributes: ['Finances', 'Projects', 'Business analytics'],
    image: apexOsImg,
    imageAlt: 'Sleek dark-mode operational analytics and financial grids on hardware display',
  },
];

export const VENTURE_FILTERS: {id: VentureCategory; label: string}[] = [
  {id: 'all', label: 'All Ventures'},
  {id: 'company', label: 'Company & Platform'},
  {id: 'games', label: 'Mobile Games'},
  {id: 'commerce', label: 'Commerce'},
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Rupesh Huamagain',
    url: 'https://www.facebook.com/share/1H4hTTgKE2/',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@rupesh_humagai',
    url: 'https://www.instagram.com/rupesh_humagai/',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/rupesh-humagain',
    url: 'https://www.linkedin.com/in/rupesh-humagain/',
  },
  {
    id: 'x',
    name: 'X',
    handle: '@Rupshhuamagain',
    url: 'https://x.com/Rupshhuamagain',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@rupeshhuamagain',
    url: 'https://youtube.com/@rupeshhuamagain',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    handle: 'u/Rupesh-humagain',
    url: 'https://www.reddit.com/u/Rupesh-humagain/s/ppspZXtDur',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'huamagainrupesh@gmail.com',
    href: 'mailto:huamagainrupesh@gmail.com',
    copyable: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+977 9818349841',
    href: 'https://wa.me/9779818349841',
    external: true,
    copyable: true,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+977 9820777842',
    href: 'tel:+9779820777842',
    copyable: true,
  },
  {
    id: 'website',
    label: 'Website',
    value: 'rupeshhumagain.com.np',
    href: 'https://rupeshhumagain.com.np',
    external: true,
  },
];
