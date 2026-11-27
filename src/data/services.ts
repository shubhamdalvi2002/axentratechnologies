export type ServiceIconKey =
  | 'code'
  | 'globe'
  | 'smartphone'
  | 'sparkles'
  | 'layers'
  | 'pen-tool'
  | 'cloud'
  | 'wrench';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: ServiceIconKey;
  benefits: string[];
  technologies: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    slug: 'software-development',
    title: 'Software Development',
    shortDescription:
      'Custom software, enterprise platforms, workflow automation, and SaaS products engineered for scale.',
    description:
      'We architect and build tailored software applications that streamline business operations, replace fragmented spreadsheets, and power digital transformation across your organization.',
    icon: 'code',
    benefits: [
      'Built around your exact operational workflows rather than rigid off-the-shelf templates',
      'Modular, maintainable architecture designed to evolve with your business',
      'Role-based access control, audit trails, and clean API integrations',
    ],
    technologies: ['TypeScript', 'Node.js', 'Java', 'Spring Boot', 'Python', 'PostgreSQL', 'MongoDB'],
    deliverables: [
      'Custom business management systems & internal tools',
      'Multi-tenant SaaS platforms & subscription workflows',
      'Enterprise software & automated operational pipelines',
      'Clean technical documentation & handover repositories',
    ],
  },
  {
    id: 'web-development',
    slug: 'web-development',
    title: 'Web Development',
    shortDescription:
      'Fast, accessible business websites, web applications, e-commerce storefronts, and admin portals.',
    description:
      'From high-converting corporate websites to data-rich web applications and administrative portals, we craft responsive web products built for speed, reliability, and clarity.',
    icon: 'globe',
    benefits: [
      'Responsive across mobile, tablet, and desktop screens with accessible markup',
      'Search-friendly structure, fast load times, and clean front-end engineering',
      'Secure customer portals, admin dashboards, and payment-ready storefronts',
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL'],
    deliverables: [
      'Corporate & marketing websites built for clarity and conversion',
      'Interactive web applications & role-specific admin dashboards',
      'E-commerce platforms with catalog, checkout, and order management',
      'Client & vendor portals with real-time reporting views',
    ],
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDescription:
      'Native Android, iOS, and cross-platform mobile applications with smooth, dependable performance.',
    description:
      'We design and develop mobile applications that put your service directly in your customers’ hands—engineered for offline resilience, clean navigation, and reliable backend sync.',
    icon: 'smartphone',
    benefits: [
      'Consistent experience across Android and iOS from a unified or native codebase',
      'Smooth gesture navigation, push notifications, and secure local storage',
      'Structured release preparation for Google Play Store and Apple App Store',
    ],
    technologies: ['Flutter', 'React Native', 'Kotlin', 'Swift', 'Firebase', 'REST APIs'],
    deliverables: [
      'Cross-platform Android & iOS mobile applications',
      'Native Android & iOS modules where hardware integration demands it',
      'Backend API integration, authentication, and push notification pipelines',
      'Store-ready builds, release checklists, and post-launch updates',
    ],
  },
  {
    id: 'ai-and-automation',
    slug: 'ai-and-automation',
    title: 'AI & Automation',
    shortDescription:
      'AI-powered applications, intelligent assistants, workflow automation, and data-driven tools.',
    description:
      'We integrate practical AI capabilities into real business software—automating repetitive intake, document processing, customer support routing, and analytical workflows.',
    icon: 'sparkles',
    benefits: [
      'Reduce manual triage and repetitive operational tasks across teams',
      'Ground AI responses in your own structured data and business rules',
      'Measure outcomes with clear human-in-the-loop review and guardrails',
    ],
    technologies: ['Python', 'Google Gemini API', 'TypeScript', 'FastAPI', 'Vector Search', 'Node.js'],
    deliverables: [
      'AI-powered web & internal productivity applications',
      'Domain-grounded chatbots and guided customer intake assistants',
      'Automated document parsing, summarization, and workflow triggers',
      'Data pipelines and predictive analytics integrations',
    ],
  },
  {
    id: 'erp-and-crm-solutions',
    slug: 'erp-and-crm-solutions',
    title: 'ERP & CRM Solutions',
    shortDescription:
      'Unified business management, CRM pipelines, employee records, inventory, billing, and operations.',
    description:
      'Replace disconnected tools with centralized ERP and CRM software tailored to how your sales, finance, inventory, and operations teams actually work every day.',
    icon: 'layers',
    benefits: [
      'Single source of truth for leads, customers, orders, stock, and invoicing',
      'Automated billing schedules, approval steps, and team permissions',
      'Real-time operational visibility without manual spreadsheet reconciliation',
    ],
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'Node.js', 'Java', '.NET Core', 'Power BI'],
    deliverables: [
      'Custom CRM pipelines for lead tracking, follow-ups, and client history',
      'Employee management, attendance, and departmental access portals',
      'Inventory control, purchase orders, and stock-level alerts',
      'Billing, invoicing, and operational reporting dashboards',
    ],
  },
  {
    id: 'ui-ux-and-product-design',
    slug: 'ui-ux-and-product-design',
    title: 'UI/UX & Product Design',
    shortDescription:
      'User research, wireframes, interactive prototypes, design systems, and end-to-end product design.',
    description:
      'Good software feels effortless. We start by understanding your users and business goals, translating complex workflows into calm, intuitive interfaces before writing production code.',
    icon: 'pen-tool',
    benefits: [
      'Validate flows with clickable prototypes before investing in full development',
      'Consistent component libraries that speed up engineering and future features',
      'Clear information hierarchy and WCAG-conscious typography and contrast',
    ],
    technologies: ['Figma', 'Design Systems', 'Interactive Prototyping', 'UX Architecture', 'WCAG Accessibility'],
    deliverables: [
      'User journey mapping, information architecture & UX research',
      'Low-fidelity wireframes and user flow diagrams',
      'High-fidelity UI designs and clickable Figma prototypes',
      'Reusable component design systems ready for engineering handoff',
    ],
  },
  {
    id: 'cloud-and-devops',
    slug: 'cloud-and-devops',
    title: 'Cloud & DevOps',
    shortDescription:
      'Cloud deployment, infrastructure setup, automated CI/CD pipelines, hosting, and scalability.',
    description:
      'We set up resilient cloud environments and automated delivery pipelines so your applications stay fast, secure, and straightforward to deploy as traffic grows.',
    icon: 'cloud',
    benefits: [
      'Repeatable, automated deployments with fewer manual release errors',
      'Environment separation for staging and production verification',
      'Optimized hosting, caching, and resource scaling to control cloud spend',
    ],
    technologies: ['AWS', 'Google Cloud', 'Docker', 'GitHub Actions', 'Nginx', 'Linux', 'Vercel'],
    deliverables: [
      'Cloud architecture setup and production hosting configuration',
      'Docker containerization and environment standardization',
      'Automated CI/CD build, test, and deployment pipelines',
      'Performance tuning, SSL, backup routines, and scaling readiness',
    ],
  },
  {
    id: 'it-consulting-and-maintenance',
    slug: 'it-consulting-and-maintenance',
    title: 'IT Consulting & Maintenance',
    shortDescription:
      'Technical consulting, system architecture reviews, upgrades, bug fixes, and ongoing optimization.',
    description:
      'Whether you are planning a new digital transformation initiative or stabilizing an existing codebase, we provide clear architectural guidance and dependable long-term support.',
    icon: 'wrench',
    benefits: [
      'Objective technical guidance on stack choices, build-vs-buy, and roadmap planning',
      'Proactive dependency updates, security patches, and performance bottleneck fixes',
      'Reliable ongoing maintenance so your internal team can stay focused on growth',
    ],
    technologies: ['System Architecture', 'Code Audits', 'Performance Profiling', 'Database Tuning', 'TypeScript'],
    deliverables: [
      'Technical discovery, architecture blueprints, and feasibility assessments',
      'Legacy codebase modernization and framework upgrades',
      'Dedicated bug resolution, regression fixes, and speed optimization',
      'Structured maintenance retainers and operational support',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
