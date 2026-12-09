export const PROFILE = {
  fullName: 'Gokulnath K',
  firstName: 'Gokulnath',
  wordmark: 'gokulnath.',
  roleHeadline: 'OutSystems & AI Developer',
  heroSummary:
    'I build scalable low-code apps on OutSystems 11 & ODC, RAG-powered workflows, and data-driven web experiences from SQL to UI.',
  location: 'Chennai, Tamil Nadu',
  phone: '+91 7010299710',
  email: 'k.gokulnath26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gokulnath-k-b591462a1',
  github: 'https://github.com/Gokulnath2606k',
  portfolioUrl: 'https://portfolio-gokulnath26-49261.web.app/',
  resumePdf: '/assets/aistudio/Gokul_Outsystems_24e279df.pdf',
  portraitImage: '/assets/aistudio/WhatsApp_Image_2026-08-23_at_8.08.28_AM_5c89fbac.jpeg',
  education: {
    degree: 'Bachelor of Technology in Artificial Intelligence and Data Science',
    shortDegree: 'B.Tech, AI & Data Science',
    college: 'Gnanamani College of Technology, Namakkal, Tamil Nadu',
    years: '2022 – 2026',
  },
};

export interface HeroMetric {
  value: string;
  label: string;
}

export const HERO_METRICS: HeroMetric[] = [
  { value: '8+', label: 'Analytics projects' },
  { value: 'O11 / ODC', label: 'OutSystems focus' },
  { value: '2026', label: 'B.Tech AI & DS' },
];

export interface PolaroidSide {
  id: string;
  roleTitle: string;
  caption: string;
  filterClass: string;
  accentBg: string;
  rotation: number;
}

export const POLAROID_SIDES: PolaroidSide[] = [
  {
    id: 'outsystems',
    roleTitle: 'OutSystems Developer',
    caption: 'Service Studio · Reactive Web · ODC',
    filterClass: 'contrast-[1.03] saturate-[1.04]',
    accentBg: 'bg-[#F5EFE6]',
    rotation: -2.5,
  },
  {
    id: 'data-analyst',
    roleTitle: 'Data Analyst',
    caption: 'SQL · Python (Pandas) · Power BI · ETL',
    filterClass: 'sepia-[0.14] contrast-[1.06]',
    accentBg: 'bg-[#EFE6D8]',
    rotation: 2.2,
  },
  {
    id: 'ai-rag',
    roleTitle: 'AI & RAG Builder',
    caption: 'RAG Concepts · LLM Workflows · REST APIs',
    filterClass: 'saturate-[0.88] contrast-[1.08]',
    accentBg: 'bg-[#F3EAE0]',
    rotation: -1.8,
  },
  {
    id: 'frontend',
    roleTitle: 'Front-End Builder',
    caption: 'HTML · CSS · JavaScript · UI Portals',
    filterClass: 'brightness-[1.03] contrast-[1.02]',
    accentBg: 'bg-[#EDE4D6]',
    rotation: 1.6,
  },
];

export interface AboutStat {
  value: string;
  label: string;
}

export const ABOUT_STATS: AboutStat[] = [
  { value: 'O11 & ODC', label: 'OutSystems low-code stack' },
  { value: '8+', label: 'End-to-end analytics projects' },
  { value: '2', label: 'Flagship web & low-code apps' },
  { value: '2022–26', label: 'B.Tech AI & Data Science' },
];

export interface ProjectItem {
  id: string;
  title: string;
  kicker: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  previewType: 'helpdesk' | 'hostelguard' | 'analytics';
  tiltDeg: number;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-it-helpdesk',
    title: 'Smart IT Helpdesk SLA Tracker',
    kicker: 'OutSystems 11 · Reactive Web',
    tagline: 'Role-based IT ticketing & real-time SLA compliance built in Service Studio.',
    description:
      'Developed a role-based IT Helpdesk application using OutSystems 11 Reactive Web, featuring ticket management, interactive dashboards, and SLA tracking tailored for Employees, Support Agents, and Administrators.',
    highlights: [
      'Structured Data Modeling with OutSystems Entities, Aggregates, and Server Actions',
      'Role-based screens and permissions for Employees, Support Agents, and Administrators',
      'Live SLA countdown tracking, ticket priority routing, and interactive operations dashboards',
      'Built and debugged end-to-end in OutSystems 11 Service Studio following SDLC practices',
    ],
    stack: ['OutSystems 11', 'Reactive Web', 'Entities & Aggregates', 'Client/Server Actions', 'Roles & Permissions'],
    githubUrl: 'https://github.com/Gokulnath2606k/Smart-IT-Helpdesk-/tree/main',
    previewType: 'helpdesk',
    tiltDeg: -1.5,
  },
  {
    id: 'hostelguard',
    title: 'HostelGuard',
    kicker: 'Web Application · Workflow Automation',
    tagline: 'Smart Hostel Outpass Management System with Student Portal & Warden Analytics.',
    description:
      'Built a hostel outpass management web app with a Student Portal for submitting requests and a Warden Dashboard showing real-time approval statistics and monthly trends, structured around automated parent verification.',
    highlights: [
      'Dedicated Student Portal for submitting outpass requests with live status tracking',
      'Warden Dashboard displaying real-time approval statistics and monthly trend charts',
      'Filterable request table with quick search and one-click export functionality',
      'Workflow structured around automated parent verification before final warden approval',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Workflow Design', 'Analytics & Export'],
    githubUrl: 'https://github.com/Gokulnath2606k/voice-pass-guard',
    previewType: 'hostelguard',
    tiltDeg: 1.2,
  },
  {
    id: 'analytics-suite',
    title: 'Multi-Domain Analytics & Leave Tracker',
    kicker: 'Data Analytics & Front-End · 8+ Projects',
    tagline: 'End-to-end EDA, ETL, Power BI dashboards across 5 industries plus web leave tracker.',
    description:
      'Built 8+ end-to-end data analytics projects spanning retail, aviation, healthcare, e-commerce, and API-based datasets using SQL, Python (Pandas), and Power BI, alongside a front-end Leave Request Form & Tracker.',
    highlights: [
      'Cleaned, transformed, and analyzed datasets across retail, aviation, healthcare, and e-commerce',
      'Authored advanced SQL queries utilizing Joins, CTEs, and Window Functions for KPI reporting',
      'Consumed REST APIs with JSON and Python Requests Library to power automated reporting',
      'Developed a clean front-end leave request form & tracker using HTML, CSS, and JavaScript',
    ],
    stack: ['SQL', 'Python (Pandas)', 'Power BI', 'REST APIs', 'HTML/CSS/JS'],
    githubUrl: 'https://github.com/Gokulnath2606k',
    previewType: 'analytics',
    tiltDeg: -1.1,
  },
];

export interface JourneyMilestone {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  bullets: string[];
  polaroidCaption: string;
  side: 'left' | 'right';
  motif: 'analytics' | 'web' | 'education';
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'labmentix',
    period: 'Feb 2026 – Jul 2026',
    role: 'Data Analyst Trainee',
    organization: 'Labmentix',
    location: 'Bangalore',
    summary:
      'Project-based Data Analytics Training Program covering SQL, Python, Power BI, EDA, ETL, and interactive dashboard development.',
    bullets: [
      'Completed intensive hands-on training across SQL, Python (Pandas), Power BI, EDA, and ETL workflows.',
      'Built 8+ end-to-end analytics projects spanning retail, aviation, healthcare, e-commerce, and API-based datasets.',
    ],
    polaroidCaption: '8+ data pipelines & dashboards',
    side: 'left',
    motif: 'analytics',
  },
  {
    id: 'nuture-tech',
    period: 'Jul 2025 – Aug 2025',
    role: 'Web Development Intern',
    organization: 'Nuture Tech',
    location: 'Erode',
    summary:
      'Hands-on front-end web development internship focused on responsive layouts, clean UI state, and practical browser interactions.',
    bullets: [
      'Built responsive front-end web interfaces using semantic HTML, modern CSS, and JavaScript.',
      'Developed a functional leave request form and tracker as a practical front-end workflow project.',
    ],
    polaroidCaption: 'shipping front-end workflows',
    side: 'right',
    motif: 'web',
  },
  {
    id: 'gct-btech',
    period: '2022 – 2026',
    role: 'B.Tech, AI & Data Science',
    organization: 'Gnanamani College of Technology',
    location: 'Namakkal, Tamil Nadu',
    summary:
      'Undergraduate engineering degree building core strength in Artificial Intelligence, Data Science, RAG architectures, SQL, and OutSystems low-code engineering.',
    bullets: [
      'Combined AI/RAG workflow fundamentals with OutSystems 11 & ODC low-code application architecture.',
      'Designed capstone and personal systems bridging business requirements with maintainable software.',
    ],
    polaroidCaption: 'where it all started',
    side: 'left',
    motif: 'education',
  },
];

export type SkillCategory =
  | 'All'
  | 'OutSystems O11'
  | 'OutSystems ODC'
  | 'AI & Integration'
  | 'Web & Database'
  | 'Practices & Analytics';

export interface SkillTile {
  id: string;
  label: string;
  category: Exclude<SkillCategory, 'All'>;
  tone: 'coral' | 'dark' | 'white' | 'sand';
  detail: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'OutSystems O11',
  'OutSystems ODC',
  'AI & Integration',
  'Web & Database',
  'Practices & Analytics',
];

export const SKILLS: SkillTile[] = [
  // OutSystems O11
  {
    id: 'os11',
    label: 'OutSystems 11',
    category: 'OutSystems O11',
    tone: 'coral',
    detail: 'End-to-end low-code application development on OutSystems 11 (O11) from business rules to production UI.',
  },
  {
    id: 'service-studio',
    label: 'Service Studio',
    category: 'OutSystems O11',
    tone: 'white',
    detail: 'Visual full-stack IDE for composing Reactive Web screens, logic flows, entities, and reusable UI blocks.',
  },
  {
    id: 'reactive-web',
    label: 'Reactive Web Apps',
    category: 'OutSystems O11',
    tone: 'dark',
    detail: 'Building responsive, client-reactive OutSystems web applications with instant state updates and dashboards.',
  },
  {
    id: 'entities',
    label: 'Data Modeling (Entities)',
    category: 'OutSystems O11',
    tone: 'sand',
    detail: 'Designing normalized database Entities, static lookup entities, and relational foreign keys inside OutSystems.',
  },
  {
    id: 'aggregates',
    label: 'Aggregates',
    category: 'OutSystems O11',
    tone: 'white',
    detail: 'Visual data fetching, filtering, sorting, joins, and grouping optimized for Reactive screens and dashboards.',
  },
  {
    id: 'client-server-actions',
    label: 'Client & Server Actions',
    category: 'OutSystems O11',
    tone: 'coral',
    detail: 'Separating fast browser-side validations from secure server-side business logic and CRUD transactions.',
  },
  {
    id: 'screen-logic',
    label: 'Screen Logic',
    category: 'OutSystems O11',
    tone: 'sand',
    detail: 'Event-driven screen lifecycle handling, dynamic form validation, conditional rendering, and UI feedback.',
  },
  {
    id: 'roles-permissions',
    label: 'Roles & Permissions',
    category: 'OutSystems O11',
    tone: 'white',
    detail: 'Role-based access control separating Employees, Support Agents, and Administrators securely across screens.',
  },
  {
    id: 'forge-components',
    label: 'Forge Components',
    category: 'OutSystems O11',
    tone: 'sand',
    detail: 'Integrating and customizing OutSystems Forge community components to accelerate delivery cleanly.',
  },
  {
    id: 'debugging',
    label: 'Debugging',
    category: 'OutSystems O11',
    tone: 'white',
    detail: 'Step-through breakpoints, Service Center error logs, and data flow inspection for maintainable apps.',
  },
  {
    id: 'integration-studio',
    label: 'Integration Studio',
    category: 'OutSystems O11',
    tone: 'dark',
    detail: 'Extending OutSystems applications with external database mappings and custom extension modules.',
  },

  // OutSystems ODC
  {
    id: 'odc-fundamentals',
    label: 'OutSystems ODC',
    category: 'OutSystems ODC',
    tone: 'coral',
    detail: 'Working knowledge of OutSystems Developer Cloud (ODC) architecture, app lifecycle, and modern cloud deployment.',
  },
  {
    id: 'odc-studio',
    label: 'ODC Studio',
    category: 'OutSystems ODC',
    tone: 'white',
    detail: 'Developing modular cloud-native applications inside ODC Studio with clean domain boundaries.',
  },
  {
    id: 'cloud-native',
    label: 'Cloud-Native Low-Code',
    category: 'OutSystems ODC',
    tone: 'sand',
    detail: 'Understanding container-backed, independently scalable low-code apps and API-first service decoupling.',
  },

  // AI & Integration
  {
    id: 'rag',
    label: 'RAG Concepts',
    category: 'AI & Integration',
    tone: 'dark',
    detail: 'Retrieval-Augmented Generation pipelines connecting external knowledge bases with grounded LLM responses.',
  },
  {
    id: 'llm-workflows',
    label: 'LLM Workflows',
    category: 'AI & Integration',
    tone: 'coral',
    detail: 'Designing structured prompt chains and LLM-assisted application workflows integrated with business data.',
  },
  {
    id: 'rest-api',
    label: 'REST APIs',
    category: 'AI & Integration',
    tone: 'white',
    detail: 'Consuming external REST endpoints, mapping response payloads, and handling errors gracefully in apps.',
  },
  {
    id: 'json',
    label: 'JSON',
    category: 'AI & Integration',
    tone: 'sand',
    detail: 'Structuring, parsing, and transforming nested JSON payloads across web apps, Python scripts, and OutSystems.',
  },
  {
    id: 'python-requests',
    label: 'Python Requests',
    category: 'AI & Integration',
    tone: 'white',
    detail: 'Automating HTTP API ingestion and dataset collection using the Python Requests library.',
  },

  // Web & Database
  {
    id: 'html',
    label: 'HTML',
    category: 'Web & Database',
    tone: 'white',
    detail: 'Accessible, semantic document structure for portals, forms, and responsive web applications.',
  },
  {
    id: 'css',
    label: 'CSS',
    category: 'Web & Database',
    tone: 'sand',
    detail: 'Responsive layouts, clean visual hierarchy, and custom UI polish across OutSystems and standalone web apps.',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    category: 'Web & Database',
    tone: 'coral',
    detail: 'Interactive client-side logic, table filtering, dashboard state, and custom scripts inside web apps.',
  },
  {
    id: 'sql',
    label: 'SQL',
    category: 'Web & Database',
    tone: 'dark',
    detail: 'Writing analytical and transactional SQL queries for reporting, ETL pipelines, and database modeling.',
  },
  {
    id: 'sql-advanced',
    label: 'Joins · CTEs · Windows',
    category: 'Web & Database',
    tone: 'white',
    detail: 'Complex multi-table Joins, readable Common Table Expressions (CTEs), and Window Functions for trend metrics.',
  },

  // Practices & Additional Analytics
  {
    id: 'python-pandas',
    label: 'Python (Pandas)',
    category: 'Practices & Analytics',
    tone: 'dark',
    detail: 'Data cleaning, EDA, feature engineering, and ETL transformations across 8+ real-world datasets.',
  },
  {
    id: 'power-bi',
    label: 'Power BI',
    category: 'Practices & Analytics',
    tone: 'coral',
    detail: 'Interactive business intelligence dashboards and KPI views for retail, aviation, healthcare, and e-commerce.',
  },
  {
    id: 'advanced-excel',
    label: 'Advanced Excel',
    category: 'Practices & Analytics',
    tone: 'white',
    detail: 'Pivot tables, lookups, structured business reporting, and export-ready analytical workbooks.',
  },
  {
    id: 'eda-etl',
    label: 'EDA & ETL',
    category: 'Practices & Analytics',
    tone: 'sand',
    detail: 'Exploratory Data Analysis and Extract-Transform-Load workflows turning raw data into clear decisions.',
  },
  {
    id: 'git-github',
    label: 'Git & GitHub',
    category: 'Practices & Analytics',
    tone: 'white',
    detail: 'Version control, branching workflows, and clean project documentation across public repositories.',
  },
  {
    id: 'sdlc-agile',
    label: 'SDLC & Agile',
    category: 'Practices & Analytics',
    tone: 'sand',
    detail: 'Collaborating in iterative sprints to translate business requirements into testable, maintainable releases.',
  },
];

export interface FocusPillar {
  id: string;
  title: string;
  subtitle: string;
  topics: string;
  iconKey: 'layers' | 'cloud' | 'sparkles' | 'database' | 'chart' | 'git';
}

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    id: 'o11',
    title: 'OutSystems 11 Engineering',
    subtitle: 'Service Studio & Reactive Web',
    topics: 'Entities · Aggregates · Client/Server Actions · Screen Logic · Roles · Forge · Debugging · Integration Studio',
    iconKey: 'layers',
  },
  {
    id: 'odc',
    title: 'OutSystems Developer Cloud',
    subtitle: 'Modern Cloud-Native Low-Code',
    topics: 'ODC Fundamentals · ODC Studio · Cloud-Native Low-Code Concepts',
    iconKey: 'cloud',
  },
  {
    id: 'ai-rag',
    title: 'AI & API Integration',
    subtitle: 'RAG & LLM Application Workflows',
    topics: 'Retrieval-Augmented Generation · LLM Workflows · REST API Consumption · JSON · Python Requests',
    iconKey: 'sparkles',
  },
  {
    id: 'web-sql',
    title: 'Web & Relational SQL',
    subtitle: 'Front-End UI & Analytical Queries',
    topics: 'HTML · CSS · JavaScript · SQL Joins · CTEs · Window Functions',
    iconKey: 'database',
  },
  {
    id: 'analytics',
    title: 'Data Analytics & BI',
    subtitle: '8+ End-to-End Domain Projects',
    topics: 'Python (Pandas) · Power BI · Advanced Excel · EDA · ETL · Dashboarding',
    iconKey: 'chart',
  },
  {
    id: 'practices',
    title: 'Delivery & Engineering Practices',
    subtitle: 'Agile Collaboration & Version Control',
    topics: 'SDLC · Agile Basics · Git & GitHub · Business-to-Technical Translation',
    iconKey: 'git',
  },
];

export interface NumberHighlight {
  target: number;
  suffix: string;
  padZero?: boolean;
  label: string;
  sublabel: string;
}

export const BY_THE_NUMBERS: NumberHighlight[] = [
  {
    target: 8,
    suffix: '+',
    padZero: true,
    label: 'Analytics Projects',
    sublabel: 'Retail, aviation, healthcare & e-commerce',
  },
  {
    target: 30,
    suffix: '+',
    label: 'Core Tools & Topics',
    sublabel: 'OutSystems O11/ODC, AI/RAG, SQL & BI',
  },
  {
    target: 2,
    suffix: '',
    padZero: true,
    label: 'Flagship Systems',
    sublabel: 'Smart IT Helpdesk & HostelGuard',
  },
  {
    target: 2,
    suffix: '',
    padZero: true,
    label: 'Industry Roles',
    sublabel: 'Labmentix Bangalore & Nuture Tech Erode',
  },
];
