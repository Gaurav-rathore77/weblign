export const categories = [
  'All',
  'Web Apps',
  'Business Websites',
  'Education Portals',
  'Landing Pages',
] as const;

export type Category = (typeof categories)[number];

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  image: string;
  imageAlt?: string;
  gradient: string;
  tech: string[];
  metrics?: string;
  demoUrl: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  features?: string[];
  timeline?: string;
  results?: string[];
  testimonial?: {
    quote: string;
    name: string;
    role: string;
  };
}

export type PortfolioPreview = Pick<
  Project,
  'id' | 'title' | 'image' | 'imageAlt' | 'gradient' | 'category'
>;

export const projects: Project[] = [
  {
    id: 'icfei-portal',
    title: 'ICFEI India – CRM & Learning Portal',
    description:
      'Secure CRM and learning portal for the International Center for Education & Innovation, supporting user management, assessments, and progress tracking.',
    category: 'Web Apps',
    image: '/images/portfolio-icfei.webp',
    imageAlt: 'ICFEI India CRM and learning portal screenshot',
    gradient: 'from-blue-700 via-blue-700 to-blue-700',
    tech: ['Next.js', 'Laravel', 'MySQL'],
    demoUrl: 'https://www.india.icfei.com/login',
    overview:
      'A centralized CRM and learning portal built to manage portal users, online assessments, academic workflows, and progress tracking for the International Center for Education & Innovation.',
    problem:
      'The institution needed a secure digital platform to manage users, conduct online assessments, publish results, and track progress across programs with role-based access and operational visibility.',
    solution:
      'We built a secure, role-based portal with user and workflow management, online assessment capabilities, result publishing, and dashboard views to support day-to-day academic operations.',
    technologies: ['Next.js', 'Laravel', 'MySQL', 'REST API', 'JWT Auth', 'Tailwind CSS'],
    features: [
      'Secure login and role-based access for portal users',
      'CRM-style management of users, workflows, and records',
      'Online assessment and result publishing workflows',
      'Student progress tracking and operational dashboard views',
    ],
  },
  {
    id: 'anita-printers',
    title: 'Anita Printers – Business Website',
    description:
      'Business website for Anita Printers showcasing printing services, offerings, and contact pathways for customer inquiries.',
    category: 'Business Websites',
    image: '/images/projects/anita-printers.webp',
    imageAlt: 'Anita Printers website preview',
    gradient: 'from-blue-700 via-blue-600 to-sky-700',
    tech: ['Website Development', 'Responsive Design', 'SEO'],
    demoUrl: 'https://www.anitaprinters.in/',
    overview:
      'A business website for Anita Printers designed to present services clearly, build credibility, and make it easy for customers to inquire online.',
    problem:
      'Printing businesses need a clear online presence to explain services, highlight capabilities, and help potential customers quickly find information and get in touch.',
    solution:
      'We delivered a responsive business website with structured service information, clear calls to action, and an accessible layout tailored for customer inquiries.',
    technologies: ['Responsive Web Design', 'Modern Frontend', 'SEO Foundations'],
    features: [
      'Clear presentation of printing services and business information',
      'Responsive layout for mobile and desktop visitors',
      'Contact and inquiry-focused user flow',
      'Professional online presence for the business',
    ],
  },
  {
    id: 'ad2print',
    title: 'AD2Print – Business Website',
    description:
      'Business website for AD2Print presenting print and advertising-related services with a clear, inquiry-ready experience.',
    category: 'Business Websites',
    image: '/images/projects/ad2print.webp',
    imageAlt: 'AD2Print website preview',
    gradient: 'from-blue-700 via-indigo-700 to-blue-700',
    tech: ['Website Development', 'Responsive Design', 'SEO'],
    demoUrl: 'https://www.ad2print.in/',
    overview:
      'A business website for AD2Print built to communicate services, showcase offerings, and support customer inquiries through a clean digital experience.',
    problem:
      'Businesses in print and advertising need an online presence that clearly communicates offerings and makes it simple for prospects to understand services and reach out.',
    solution:
      'We created a responsive website with organized service content, straightforward navigation, and conversion-focused contact pathways.',
    technologies: ['Responsive Web Design', 'Modern Frontend', 'SEO Foundations'],
    features: [
      'Service-focused content structure for print and advertising offerings',
      'Mobile-friendly, responsive browsing experience',
      'Clear calls to action for inquiries and contact',
      'Clean, professional business website presentation',
    ],
  },
  {
    id: 'negi-caterer',
    title: 'Negi Caterer – Business Website',
    description:
      'Business website for Negi Caterer highlighting catering services and making it easy for customers to explore offerings and get in touch.',
    category: 'Business Websites',
    image: '/images/projects/negicaterer.webp',
    imageAlt: 'Negi Caterer website preview',
    gradient: 'from-emerald-700 via-blue-700 to-blue-700',
    tech: ['Website Development', 'Responsive Design', 'SEO'],
    demoUrl: 'https://negicaterer.in/',
    overview:
      'A business website for Negi Caterer designed to showcase catering services, communicate key information, and support customer inquiries.',
    problem:
      'Catering businesses benefit from an accessible online presence where customers can understand services, view offerings, and quickly contact the business.',
    solution:
      'We built a responsive website with clear service presentation, user-friendly navigation, and inquiry-focused sections to help customers connect easily.',
    technologies: ['Responsive Web Design', 'Modern Frontend', 'SEO Foundations'],
    features: [
      'Clear presentation of catering services and offerings',
      'Responsive experience across devices',
      'Inquiry and contact-oriented page flow',
      'Professional digital presence for local customers',
    ],
  },
  {
    id: 'jayshrishyam-transport',
    title: 'Jay Shri Shyam Transport - Business Website',
    description:
      'Business website for Jay Shri Shyam Transport to present transport services and make it easier for customers to get in touch.',
    category: 'Business Websites',
    image: '/images/projects/new/jayshrishyam-transport.png',
    imageAlt: 'Jay Shri Shyam Transport website homepage',
    gradient: 'from-blue-800 via-slate-800 to-blue-700',
    tech: ['Website Development', 'Responsive Design', 'SEO'],
    demoUrl: 'https://jayshrishyamtransport.online',
    overview:
      'A business website created for Jay Shri Shyam Transport to showcase services and provide clear contact options for customers.',
    problem:
      'Transport businesses need a simple online presence where customers can understand services and quickly reach out for inquiries.',
    solution:
      'We built a responsive business website with clear service information, straightforward navigation, and contact-focused sections.',
    technologies: ['Responsive Web Design', 'Modern Frontend', 'SEO Foundations'],
    features: [
      'Service-focused business website layout',
      'Responsive design for mobile and desktop users',
      'Clear contact and inquiry flow',
      'Professional online presence for transport services',
    ],
  },
  {
    id: 'vvcrm',
    title: 'VVCRM - CRM Web Application',
    description:
      'CRM web application for managing business records and workflows through a centralized dashboard interface.',
    category: 'Web Apps',
    image: '/images/projects/new/vvcrm.png',
    imageAlt: 'VVCRM web application dashboard',
    gradient: 'from-blue-700 via-blue-700 to-blue-800',
    tech: ['Next.js', 'CRM', 'Dashboard'],
    demoUrl: 'https://vvcrm.weblign.in',
    overview:
      'A CRM web application built to help manage business data and workflows from a centralized interface.',
    problem:
      'Businesses often manage customer and operational data across disconnected tools, making tracking and follow-up harder.',
    solution:
      'We built a CRM-focused web application with dashboard views and structured workflows for day-to-day business management.',
    technologies: ['Next.js', 'React', 'Web Application Development'],
    features: [
      'Centralized CRM dashboard interface',
      'Structured workflow and record management',
      'Responsive web application layout',
      'Business-focused admin experience',
    ],
  },
  {
    id: 'weblign-crm',
    title: 'Weblign CRM - Business Management System',
    description:
      'CRM system designed to organize leads, customer information, and business workflows in one place.',
    category: 'Web Apps',
    image: '/images/projects/new/weblign-crm.png',
    imageAlt: 'Weblign CRM system dashboard',
    gradient: 'from-blue-800 via-blue-700 to-cyan-800',
    tech: ['Next.js', 'CRM', 'Business System'],
    demoUrl: 'https://crm.weblign.in/',
    overview:
      'A CRM system built to centralize leads, customer details, and operational workflows for easier business management.',
    problem:
      'Teams need a clear system to track leads, customer information, and follow-ups without relying on scattered spreadsheets or messages.',
    solution:
      'We developed a CRM web system with organized views and workflow-focused screens to support business operations.',
    technologies: ['Next.js', 'React', 'Web Application Development'],
    features: [
      'Lead and customer record management',
      'Dashboard-style business workflow views',
      'Centralized system for daily operations',
      'Responsive interface for web access',
    ],
  },
  {
    id: 'skinora',
    title: 'Skinora - Web Platform',
    description:
      'Web platform with a modern interface designed to present products/services and support user interactions online.',
    category: 'Web Apps',
    image: '/images/projects/new/skinora.png',
    imageAlt: 'Skinora web platform homepage',
    gradient: 'from-blue-700 via-slate-700 to-blue-700',
    tech: ['Next.js', 'Responsive Design', 'Web Platform'],
    demoUrl: 'https://skinora.weblign.in/',
    overview:
      'A web platform built with a clean, modern interface for presenting offerings and supporting online user interactions.',
    problem:
      'Brands need a clear digital platform that presents their offering professionally and works smoothly across devices.',
    solution:
      'We created a responsive web platform with structured content, modern UI, and an accessible user flow.',
    technologies: ['Next.js', 'React', 'Responsive Web Design'],
    features: [
      'Modern web interface',
      'Responsive layout across devices',
      'Structured content presentation',
      'User-friendly navigation flow',
    ],
  },
  {
    id: 'chocolate-jp-point',
    title: 'Chocolate JP Point - Landing Page',
    description:
      'Landing page designed to showcase Chocolate JP Point offerings with a focused, mobile-friendly layout.',
    category: 'Landing Pages',
    image: '/images/projects/new/chocolate-jp-point.png',
    imageAlt: 'Chocolate JP Point landing page preview',
    gradient: 'from-blue-800 via-slate-800 to-blue-700',
    tech: ['Landing Page', 'Responsive Design', 'UI Design'],
    demoUrl: 'https://chocklate-jp-point.vercel.app/',
    overview:
      'A landing page built to present Chocolate JP Point with a clear layout and mobile-friendly user experience.',
    problem:
      'A focused landing page helps businesses present offerings clearly and guide visitors toward inquiries or actions.',
    solution:
      'We designed a responsive landing page with clear sections, visual presentation, and an easy browsing flow.',
    technologies: ['Modern Frontend', 'Responsive Web Design'],
    features: [
      'Focused landing page structure',
      'Mobile-friendly responsive layout',
      'Clear content sections',
      'Visual brand presentation',
    ],
  },
  {
    id: 'jp-point-landing-page',
    title: 'JP Point - Landing Page',
    description:
      'Landing page for JP Point with a clean layout to present key information and engage visitors.',
    category: 'Landing Pages',
    image: '/images/projects/new/jp-point-landing-page.png',
    imageAlt: 'JP Point landing page preview',
    gradient: 'from-slate-800 via-blue-800 to-blue-700',
    tech: ['Landing Page', 'Responsive Design', 'UI Design'],
    demoUrl: 'https://jp-point-landing-page.vercel.app/',
    overview:
      'A landing page created for JP Point to present key information in a clean, easy-to-navigate format.',
    problem:
      'Businesses need a simple page that communicates key information quickly and works well on mobile devices.',
    solution:
      'We built a responsive landing page with clear sections and a straightforward user flow.',
    technologies: ['Modern Frontend', 'Responsive Web Design'],
    features: [
      'Clean landing page layout',
      'Responsive design for all devices',
      'Clear information sections',
      'Simple visitor-friendly flow',
    ],
  },
  {
    id: 'cafe-landing-page',
    title: 'Cafe Landing Page',
    description:
      'Cafe landing page concept with a visual layout for showcasing menu highlights and business details.',
    category: 'Landing Pages',
    image: '/images/projects/new/cafe-landing-page.png',
    imageAlt: 'Cafe landing page website preview',
    gradient: 'from-blue-800 via-zinc-800 to-blue-700',
    tech: ['Landing Page', 'Responsive Design', 'UI Design'],
    demoUrl: 'https://cafe-landing-page-azure.vercel.app/',
    overview:
      'A cafe landing page designed to showcase offerings and business details through a visual, mobile-friendly layout.',
    problem:
      'Cafes and local businesses benefit from a simple landing page that highlights offerings and key details for visitors.',
    solution:
      'We designed a responsive landing page with visual sections and clear content structure for a cafe-style business presence.',
    technologies: ['Modern Frontend', 'Responsive Web Design'],
    features: [
      'Visual landing page layout',
      'Mobile-friendly responsive design',
      'Menu/business detail sections',
      'Clean user experience',
    ],
  },
  {
    id: 'weblign-velora',
    title: 'Velora - Website Project',
    description:
      'Website project with a modern visual layout designed to present brand content clearly across devices.',
    category: 'Business Websites',
    image: '/images/projects/new/weblign-velora.png',
    imageAlt: 'Velora website project preview',
    gradient: 'from-blue-700 via-indigo-800 to-slate-800',
    tech: ['Website Development', 'Responsive Design', 'UI Design'],
    demoUrl: 'https://weblign-velora.vercel.app/',
    overview:
      'A website project built with a modern layout to present brand content and information in a clear, responsive format.',
    problem:
      'A brand website needs clear structure and responsive design so visitors can understand the offering and navigate easily.',
    solution:
      'We created a responsive website with modern UI sections and a clean content flow.',
    technologies: ['Modern Frontend', 'Responsive Web Design'],
    features: [
      'Modern website layout',
      'Responsive across devices',
      'Clear content structure',
      'Brand-focused presentation',
    ],
  },
  {
    id: 'ecommerce-demo',
    title: 'E-commerce Website Demo',
    description:
      'E-commerce website demo showcasing product browsing and an online store-style user experience.',
    category: 'Web Apps',
    image: '/images/projects/new/ecommerce-demo.png',
    imageAlt: 'E-commerce website demo homepage',
    gradient: 'from-blue-800 via-blue-700 to-emerald-800',
    tech: ['E-commerce', 'Responsive Design', 'Web App'],
    demoUrl: 'https://e-commerce-blond-rho-67.vercel.app/',
    overview:
      'An e-commerce website demo built to showcase an online store experience with product-focused layouts and responsive design.',
    problem:
      'Online stores need a clear product browsing experience and a layout that works well on both desktop and mobile.',
    solution:
      'We built an e-commerce demo with storefront-style sections, product-focused UI, and responsive browsing.',
    technologies: ['Modern Frontend', 'Responsive Web Design'],
    features: [
      'Storefront-style product layout',
      'Responsive browsing experience',
      'Clear product presentation sections',
      'Modern e-commerce UI structure',
    ],
  },
];

export const featuredProject: Project = projects[0];
