import {
  AudienceGroup,
  CorePrinciple,
  ExplorationArea,
  PerspectiveArticle,
  ProductItem,
} from '../types';

export const BRAND = {
  name: 'Diverge Inc.',
  primaryTagline: 'Engineering Different Possibilities.',
  philosophyQuote:
    'Meaningful progress begins when we are willing to take a different direction.',
  mission:
    'To explore possibilities, engineer meaningful technological solutions, and create independent digital products that make a practical difference.',
  vision:
    'To build an enduring, independent technology company defined by disciplined curiosity—one that questions conventional boundaries, investigates emerging frontiers thoughtfully, and creates software and intellectual property with lasting relevance.',
  positioningLead:
    'Diverge Inc. is an independent technology and innovation company. Our present operational foundation is developing and owning proprietary software products, while our long-term ambition spans broader technological exploration, research, and digital product creation.',
};

export const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    number: '01',
    title: 'Innovation',
    summary:
      'Question conventional approaches, explore alternative possibilities, and pursue clearer, more effective ways of solving real problems.',
  },
  {
    number: '02',
    title: 'Engineering Excellence',
    summary:
      'Develop technology with sustained attention to quality, reliability, performance, usability, and long-term maintainability.',
  },
  {
    number: '03',
    title: 'Exploration',
    summary:
      'Remain curious about emerging technologies, evolving industries, and previously unexplored opportunities across disciplines.',
  },
  {
    number: '04',
    title: 'Practical Impact',
    summary:
      'Ensure innovation serves a clear purpose. Technology should address genuine needs and deliver tangible value to the people who rely on it.',
  },
  {
    number: '05',
    title: 'Independence',
    summary:
      'Build and own proprietary intellectual property, independent software products, and internal technological capabilities that establish a lasting corporate identity.',
  },
  {
    number: '06',
    title: 'Continuous Evolution',
    summary:
      'Stay adaptable—continually learning, refining our engineering practices, and expanding our technological capabilities over time.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'neon',
    route: 'neon',
    index: '01',
    name: 'Neon',
    tagline: 'Budgeting and financial management for everyday clarity.',
    domain: 'Financial Technology · Consumer Software',
    platform: 'Android',
    distributionChannel: 'Google Play',
    status: 'available',
    statusLabel: 'Available on Google Play',
    summary:
      'Neon is a proprietary budgeting and financial management application developed and owned by Diverge Inc. Designed to make personal finance approachable, it reflects our focus on practical, accessible digital tools.',
    overview: [
      'Neon represents Diverge Inc.’s active work in financial technology and consumer-oriented software engineering. Built as an independent product owned by the company, it helps individuals organize and manage their finances through clear, accessible digital tooling.',
      'Rather than overwhelming users with unnecessary complexity, Neon is shaped around practical utility and everyday reliability—demonstrating how thoughtful software engineering can improve routine financial decision-making.',
    ],
    focusPoints: [
      'Dedicated budgeting and personal financial management focus.',
      'Designed for everyday accessibility and straightforward usability.',
      'Independently developed and owned by Diverge Inc.',
      'Publicly distributed for Android via Google Play.',
    ],
    previewImage: '/assets/aistudio/NEON_APP_61247dda.webp',
    previewAlt:
      'Neon — Your Money. Your Move. Budgeting and financial management Android app preview',
    externalUrl:
      'https://play.google.com/store/apps/details?id=com.mpesaneon.app',
    externalCtaLabel: 'View Neon on Google Play',
  },
  {
    id: 'photolens',
    route: 'photolens',
    index: '02',
    name: 'PhotoLens Forensics',
    tagline: 'Digital image forensics and authenticity analysis for Windows.',
    domain: 'Digital Forensics · Specialized Desktop Software',
    platform: 'Windows Desktop',
    distributionChannel: 'Microsoft Store (Planned)',
    status: 'in-development',
    statusLabel: 'In Development · Upcoming',
    summary:
      'PhotoLens Forensics is a Windows desktop software product currently under development. It helps users examine digital images, investigate potential manipulation, analyze image characteristics, and better understand image authenticity and history.',
    overview: [
      'PhotoLens Forensics reflects Diverge Inc.’s expansion into specialized professional software and digital forensics. As visual media becomes easier to alter and harder to verify at a glance, practical inspection tools are increasingly valuable.',
      'The application is currently in active development for Windows desktop environments, with planned distribution through the Microsoft Store. It is not yet publicly available; release details will be announced as development milestones are completed.',
    ],
    focusPoints: [
      'Structured examination of digital image files and characteristics.',
      'Tools to assist in investigating potential image manipulation.',
      'Support for understanding the authenticity and history of digital images.',
      'Native Windows desktop application planned for the Microsoft Store.',
    ],
    previewImage: '/assets/aistudio/PhotoLens_Forensics__2e38d819.webp',
    previewAlt:
      'PhotoLens Forensics — Inspect, Analyse, Uncover. Windows digital image forensics software preview',
  },
];

export const EXPLORATION_AREAS: ExplorationArea[] = [
  {
    id: 'software-engineering',
    number: '01',
    title: 'Software Engineering & Development',
    description:
      'Building durable, well-architected applications across mobile, desktop, and web platforms with an emphasis on maintainability and usability.',
    contextNote: 'Current operational foundation',
  },
  {
    id: 'financial-technology',
    number: '02',
    title: 'Financial Technology',
    description:
      'Designing accessible digital tools that help individuals and organizations navigate budgeting, financial visibility, and practical money management.',
    contextNote: 'Active product focus (Neon)',
  },
  {
    id: 'digital-security-forensics',
    number: '03',
    title: 'Digital Security & Forensics',
    description:
      'Investigating methods and desktop tooling for examining digital media integrity, file characteristics, and verification workflows.',
    contextNote: 'Active product development (PhotoLens Forensics)',
  },
  {
    id: 'ai-intelligent-systems',
    number: '04',
    title: 'Artificial Intelligence & Intelligent Systems',
    description:
      'Exploring practical ways intelligent systems and applied machine learning can augment analysis, decision-making, and human workflows.',
    contextNote: 'Area of interest & exploration',
  },
  {
    id: 'productivity-business',
    number: '05',
    title: 'Productivity & Business Software',
    description:
      'Examining opportunities to build focused software that removes friction from operational workflows and everyday professional tasks.',
    contextNote: 'Area of interest & exploration',
  },
  {
    id: 'data-driven-technologies',
    number: '06',
    title: 'Data-Driven Technologies',
    description:
      'Investigating structured ways to interpret, organize, and surface clarity from complex datasets without obscuring the underlying facts.',
    contextNote: 'Area of interest & exploration',
  },
  {
    id: 'emerging-digital',
    number: '07',
    title: 'Emerging Digital Technologies',
    description:
      'Monitoring evolving computing paradigms and adjacent technological disciplines where independent product development can contribute meaningful value.',
    contextNote: 'Long-term exploratory horizon',
  },
];

export const TARGET_AUDIENCES: AudienceGroup[] = [
  {
    title: 'Individuals & Product Users',
    description:
      'People seeking reliable, thoughtfully designed software such as Neon for personal financial management, and upcoming desktop utilities like PhotoLens Forensics.',
    actionLabel: 'Explore Products',
    targetRoute: 'products',
  },
  {
    title: 'Businesses & Organizations',
    description:
      'Teams evaluating Diverge’s software products or interested in practical technological solutions grounded in clear engineering standards.',
    actionLabel: 'Start a Conversation',
    targetRoute: 'contact',
    inquiryTopic: 'collaboration',
  },
  {
    title: 'Developers & Technologists',
    description:
      'Engineers, researchers, and builders interested in how Diverge approaches software quality, independent IP, and emerging problem spaces.',
    actionLabel: 'Read Perspectives',
    targetRoute: 'perspectives',
  },
  {
    title: 'Collaborators & Strategic Partners',
    description:
      'Independent thinkers and organizations exploring aligned technological partnerships, joint experiments, or distribution opportunities.',
    actionLabel: 'Discuss Collaboration',
    targetRoute: 'contact',
    inquiryTopic: 'collaboration',
  },
  {
    title: 'Investors & Stakeholders',
    description:
      'Long-term oriented stakeholders following Diverge’s direction, independent product foundation, and disciplined approach to future expansion.',
    actionLabel: 'Company Direction',
    targetRoute: 'about',
  },
  {
    title: 'Technology Enthusiasts & Innovators',
    description:
      'Curious minds who question conventional defaults and follow independent companies working across multiple digital disciplines.',
    actionLabel: 'Explore Our Philosophy',
    targetRoute: 'about',
  },
];

export const LEAD_PERSPECTIVE: PerspectiveArticle = {
  id: 'why-diverge',
  code: 'NOTE 01 · PHILOSOPHY',
  title: 'Why Diverge: Building an Independent Technology Company Without Artificial Boundaries',
  category: 'philosophy',
  categoryLabel: 'Company Philosophy',
  readTime: '5 min read',
  summary:
    'The name Diverge reflects a deliberate principle: meaningful progress often begins by questioning whether the prevailing way of solving a problem is the only way—or the best one.',
  paragraphs: [
    'Many technology organizations narrow their identity too early. They define themselves strictly by a single delivery model, a single platform, or a single category of application. While focus matters in execution, overly narrow self-definitions can limit curiosity and discourage exploration when new problems emerge.',
    'Diverge Inc. was conceived with a broader horizon. Today, our operational foundation is building and owning independent software products. We value the discipline required to design, engineer, ship, and support real software used by real people. At the same time, our current products represent the starting point of our journey rather than its outer boundary.',
    'Diverging from convention does not mean pursuing novelty for its own sake. It means examining existing tools with clear eyes, asking where current approaches fall short, and investing engineering rigor into solutions that create practical value.',
    'As Diverge grows, our commitment remains straightforward: build proprietary intellectual property with care, communicate honestly about what exists today versus what we are exploring next, and let durable work define our reputation over time.',
  ],
  takeaways: [
    'Software products are Diverge’s present foundation, while multi-disciplinary technological exploration defines our long-term horizon.',
    'Ownership of independent intellectual property gives the company room to think long-term and evolve deliberately.',
    'Credibility comes from matching ambition with honesty—distinguishing active products, work in development, and areas of future interest.',
  ],
};

export const PERSPECTIVE_ARTICLES: PerspectiveArticle[] = [
  {
    id: 'practical-fintech-neon',
    code: 'NOTE 02 · PRODUCT FOCUS',
    title: 'Designing Practical Personal Finance Software: The Motivation Behind Neon',
    category: 'products',
    categoryLabel: 'Product Focus',
    readTime: '4 min read',
    summary:
      'Why accessible budgeting tools matter in everyday financial life, and what shipping an Android application on Google Play teaches about clarity and reliability.',
    paragraphs: [
      'Managing personal finances is an everyday necessity, yet many financial tools struggle to balance usefulness with clarity. Some bury basic budgeting tasks beneath cluttered interfaces, while others make routine tracking harder than it needs to be.',
      'Neon is Diverge Inc.’s budgeting and financial management application for Android, publicly available through Google Play. It reflects our belief that financial technology should feel approachable, dependable, and directly useful to individuals managing their day-to-day finances.',
      'Developing and maintaining an independent consumer application also grounds our engineering standards in practical reality: clear user flows, consistent behavior, and respect for the user’s time.',
    ],
    takeaways: [
      'Neon anchors Diverge’s active presence in financial technology and consumer-oriented software.',
      'Accessibility and practical utility guide product decisions more than feature bloat.',
      'Available today on Android via the official Google Play listing.',
    ],
  },
  {
    id: 'digital-image-authenticity',
    code: 'NOTE 03 · DIGITAL FORENSICS',
    title: 'Understanding Digital Image Integrity: Why We Are Building PhotoLens Forensics',
    category: 'products',
    categoryLabel: 'Product Focus',
    readTime: '5 min read',
    summary:
      'An introduction to the problem space motivating PhotoLens Forensics—our upcoming Windows desktop software focused on examining image characteristics and authenticity.',
    paragraphs: [
      'Digital images carry weight across journalism, research, documentation, and everyday communication. Yet modern editing tools make altering visual content fast and often difficult to detect through casual inspection.',
      'PhotoLens Forensics is a Windows desktop software product currently under development at Diverge Inc. Its purpose is to help users examine digital images more closely—investigating potential manipulation, analyzing underlying image characteristics, and better understanding an image’s authenticity and history.',
      'While PhotoLens Forensics remains in development ahead of its planned Microsoft Store distribution, it illustrates how Diverge applies software engineering to specialized technical domains beyond consumer mobile apps.',
    ],
    takeaways: [
      'PhotoLens Forensics is currently in development for Windows desktop and is not yet publicly released.',
      'Intended distribution channel is the Microsoft Store.',
      'Marks Diverge’s deliberate expansion into specialized professional software and digital forensics.',
    ],
  },
  {
    id: 'engineering-discipline',
    code: 'NOTE 04 · PHILOSOPHY',
    title: 'Engineering Excellence Over Hype: Building Software Meant to Last',
    category: 'philosophy',
    categoryLabel: 'Company Philosophy',
    readTime: '4 min read',
    summary:
      'Why reliability, maintainability, and honest communication matter more than empty superlatives when building an independent technology company.',
    paragraphs: [
      'Technology commentary is full of sweeping promises and inflated terminology. Yet users and organizations rarely remember slogans—they remember whether a tool works cleanly when they need it.',
      'At Diverge, engineering excellence means paying attention to fundamentals: clear architecture, dependable performance, approachable interfaces, and codebases that can evolve cleanly over years rather than collapsing under quick fixes.',
      'That same discipline applies to how we talk about our work. We prefer concise, transparent explanations of what a product does today and what remains exploratory.',
    ],
    takeaways: [
      'Quality, reliability, and long-term maintainability form the baseline of every Diverge product.',
      'Clear, grounded communication builds durable trust with users, developers, and partners.',
    ],
  },
  {
    id: 'exploring-adjacent-disciplines',
    code: 'NOTE 05 · EXPLORATION',
    title: 'Looking Ahead: How Diverge Evaluates Emerging Technological Disciplines',
    category: 'exploration',
    categoryLabel: 'Future Exploration',
    readTime: '5 min read',
    summary:
      'How an independent product company explores artificial intelligence, data-driven systems, productivity software, and digital security without overextending.',
    paragraphs: [
      'Curiosity is essential for any company that intends to remain relevant across changing technological eras. Areas such as artificial intelligence, data-driven tools, digital security, and business productivity software present compelling opportunities for thoughtful product builders.',
      'Exploring an area of interest does not mean claiming established mastery overnight. For Diverge, exploration means studying real problems, experimenting responsibly, developing internal capabilities, and moving toward formal products only when a solution offers genuine practical impact.',
      'This measured approach allows our company identity to grow naturally—supporting future products across multiple disciplines while keeping our present foundation credible and focused.',
    ],
    takeaways: [
      'Areas of exploration represent genuine curiosity and long-term ambition, not fictional departments.',
      'New products emerge where technical exploration intersects with real-world practical value.',
    ],
  },
];

export const COMPANY_DETAILS = {
  legalName: 'Diverge Inc.',
  registrationNumber: 'BN-WLSPRQEZ',
  dunsNumber: '36-997-6361',
  registrationDate: 'Wed, 22 April, 2026',
  primaryEmail: 'contact@diverge-inc.com',
  supportEmail: 'support@diverge-inc.com',
  headOffice: 'Rosemary Anex, House No 5, Millimani Rd, Nairobi',
  postalAddress: 'Njiru District Njiru, P.O Box 0010025, 00100 - G.P.O Nairobi',
  registrationSummary: 'Reg. No. BN-WLSPRQEZ · D-U-N-S 36-997-6361 · Nairobi',
};

export const OWNER_PLACEHOLDERS = {
  socialChannels: '[Official Social Media Links — To Be Completed]',
};
