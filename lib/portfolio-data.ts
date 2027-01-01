import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from './site';

// ── Types ───────────────────────────────────────────────────────────────────

export type ProjectCategory = 'devops' | 'fullstack' | 'ai';
export type StackCategory = 'cloud' | 'app' | 'data';

export interface HeroFocusItem {
  label: string;
  detail: string;
}

export interface CapabilityPillar {
  num: string;
  title: string;
  body: string;
}

export interface StackGroup {
  id: string;
  category: StackCategory;
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current: boolean;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  current: boolean;
  credentialCategory: 'degree' | 'certificate';
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  architectureNote?: string;
  highlights?: string[];
  tech: string[];
  programmingLanguages: string[];
  featured: boolean;
  includeInSchema: boolean;
  github: string;
  link?: string;
  stars: number | null;
}

// ── Owner Profile ───────────────────────────────────────────────────────────

export const OWNER = {
  name: 'Kavindu Bimsara',
  alternateNames: ['Kavindu Bimsara Gamaethige', 'K. Bimsara', 'kbimsara'],
  jobTitle: 'Associate DevOps Engineer & Software Engineer',
  headlineRole: 'Associate DevOps Engineer',
  currentCompany: 'Behaviol Pty Ltd',
  currentCompanyUrl: 'https://behaviol.com',
  location: 'Kalutara, Sri Lanka',
  addressLocality: 'Kalutara',
  addressRegion: 'Western Province',
  countryCode: 'LK',
  homeLocation: 'Sri Lanka',
  availability: 'Sri Lanka & Global Remote',
  degreeSummary: 'B.Sc. (Hons) SE, SLTC',
  focusSummary: 'Cloud IaC & Full-Stack',
  email: EMAIL,
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
  resumeUrl: RESUME_URL,
  shortBio:
    'Associate DevOps Engineer at Behaviol Pty Ltd and Software Engineering undergraduate at SLTC Research University in Sri Lanka, specializing in Kubernetes, Terraform IaC on GCP and AWS, CI/CD automation, and Next.js full-stack engineering for local and remote teams.',
} as const;

export const QUICK_FACTS = [
  { label: 'Based in', value: OWNER.location },
  { label: 'Current Role', value: 'Associate DevOps, Behaviol' },
  { label: 'Studying', value: OWNER.degreeSummary },
  { label: 'Availability', value: OWNER.availability },
] as const;

// ── Hero Proof Strip ────────────────────────────────────────────────────────

export const HERO_FOCUS_ITEMS: HeroFocusItem[] = [
  {
    label: 'Cloud & IaC',
    detail: 'Kubernetes & Terraform (GCP / AWS)',
  },
  {
    label: 'Delivery & Monitoring',
    detail: 'CI/CD (GitHub Actions, Jenkins) · Prometheus & Grafana',
  },
  {
    label: 'Software Engineering',
    detail: 'Next.js, TypeScript & Python FastAPI',
  },
];

// ── Core Capabilities ───────────────────────────────────────────────────────

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    num: '01',
    title: 'Cloud Infrastructure & IaC',
    body: 'Provisioning Google Cloud Platform (GCP) and AWS environments declaratively with Terraform so networking, compute, and permissions remain versioned, repeatable, and free of manual console drift.',
  },
  {
    num: '02',
    title: 'Containerization & Orchestration',
    body: 'Packaging backend and full-stack applications in lean Docker containers and operating reliable workloads on Kubernetes clusters so services deploy consistently and scale predictably.',
  },
  {
    num: '03',
    title: 'CI/CD & Observability',
    body: 'Automating build, test, and deployment pipelines across GitHub Actions, Jenkins, and Bash scripting, paired with Prometheus and Grafana dashboards for real-time cluster health and metrics visibility.',
  },
  {
    num: '04',
    title: 'Full-Stack Web & Backend Architecture',
    body: 'Engineering end-to-end web applications and APIs with Next.js, React, TypeScript, Node.js, and Python FastAPI—connecting clean product code directly to its cloud runtime and database layer.',
  },
];

// ── Categorized Tech Stack ──────────────────────────────────────────────────

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'cloud',
    category: 'cloud',
    title: 'Cloud & Containers',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Google Cloud (GCP)', 'AWS', 'Oracle Cloud', 'Vercel'],
  },
  {
    id: 'cicd',
    category: 'cloud',
    title: 'CI/CD & Observability',
    items: ['GitHub Actions', 'Jenkins', 'Prometheus', 'Grafana', 'Bash'],
  },
  {
    id: 'languages',
    category: 'app',
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'Java', 'Dart', 'C', 'C#'],
  },
  {
    id: 'frontend',
    category: 'app',
    title: 'Frontend & Mobile',
    items: ['Next.js', 'React', 'React Native', 'Flutter', 'Three.js', 'Tailwind CSS', 'Leaflet'],
  },
  {
    id: 'backend',
    category: 'app',
    title: 'Backend, APIs & AI',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Laravel', 'Django', 'C# .NET', 'Java Spring Boot', 'RabbitMQ', 'LightGBM', 'scikit-learn', 'NextAuth'],
  },
  {
    id: 'data',
    category: 'data',
    title: 'Databases & Tooling',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Git', 'Postman', 'Firebase'],
  },
];

// ── Work Experience ─────────────────────────────────────────────────────────

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Associate DevOps Engineer',
    company: 'Behaviol Pty Ltd',
    period: 'May 2026 - Present',
    current: true,
    summary:
      'As Associate DevOps Engineer at Behaviol Pty Ltd, I lead day-to-day application containerization with Docker, declarative Google Cloud Platform (GCP) infrastructure provisioning using Terraform, and automated CI/CD delivery pipelines.',
    bullets: [],
    tags: ['Docker', 'Kubernetes', 'GCP', 'Terraform', 'CI/CD'],
  },
  {
    role: 'Intern DevOps Engineer',
    company: 'Behaviol Pty Ltd',
    period: 'Nov 2025 - May 2026',
    current: false,
    summary:
      'As Intern DevOps Engineer at Behaviol Pty Ltd, I built core Docker/Kubernetes deployment workflows, Terraform IaC modules, CI/CD automation, and Prometheus/Grafana observability dashboards—advancing to Associate DevOps Engineer in May 2026.',
    bullets: [
      'Containerized applications with Docker and managed deployments on Kubernetes (GCP).',
      'Provisioned Google Cloud infrastructure declaratively using Terraform.',
      'Built and maintained CI/CD pipelines across GitHub Actions and Jenkins.',
      'Wrote Bash automation scripts to eliminate repetitive operational tasks.',
      'Configured Prometheus and Grafana dashboards to monitor cluster health and metrics.',
    ],
    tags: [
      'Docker',
      'Kubernetes',
      'GCP',
      'Terraform',
      'GitHub Actions',
      'Jenkins',
      'Grafana',
      'Prometheus',
    ],
  },
  {
    role: 'Software Developer Trainee',
    company: 'Mahapola Ports & Maritime Academy',
    period: 'Jul 2022 - Jan 2023',
    current: false,
    summary:
      'As Software Developer Trainee at Mahapola Ports & Maritime Academy, I designed relational SQL database schemas and delivered responsive internal web applications using PHP, MySQL, JavaScript, Ajax, and Bootstrap.',
    bullets: [
      'Designed and maintained SQL-based relational database schemas.',
      'Built responsive UI components with Bootstrap and dynamic Ajax data tables.',
      'Implemented client-side validation in JavaScript and reusable PHP server modules.',
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'Ajax', 'Bootstrap'],
  },
];

// ── Education & Certifications ──────────────────────────────────────────────

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Sc. (Hons) in Software Engineering',
    institution: 'SLTC Research University, Padukka',
    period: '2022 - Present',
    current: true,
    credentialCategory: 'degree',
  },
  {
    degree: 'Certificate in DevOps Master Program',
    institution: 'NetXperts (PVT) LTD',
    period: '2025',
    current: false,
    credentialCategory: 'certificate',
  },
  {
    degree: 'Software Developer NVQ Level 4',
    institution: 'Vocational Training Authority, Kalutara South',
    period: '2021 - 2022',
    current: false,
    credentialCategory: 'certificate',
  },
  {
    degree: 'Certificate in Applied IT',
    institution: 'SLT Moratuwa',
    period: '2018',
    current: false,
    credentialCategory: 'certificate',
  },
];

export const HACKATHON_NOTE = {
  event: 'CodeMania Hackathon v4',
  year: '2023',
  institution: 'SLTC Research University',
};

// ── Projects ────────────────────────────────────────────────────────────────

export const PROJECTS: ProjectItem[] = [
  {
    title: 'JobScrapper',
    subtitle: 'Automated job board aggregator',
    year: '2026',
    category: 'fullstack',
    categoryLabel: 'Full-Stack · Cloud',
    description:
      'Full-stack Next.js and React job aggregator backed by MongoDB. A dedicated background scraper worker on Oracle Cloud refreshes LinkedIn and major job board listings every 15 minutes into MongoDB, keeping the Vercel-hosted frontend fast and current.',
    architectureNote:
      'Split runtime architecture: the Next.js UI runs on Vercel while a scheduled background worker on Oracle Cloud executes scraping pipelines and writes normalized listings into MongoDB every 15 minutes.',
    highlights: ['15-min refresh cycle', 'Vercel + Oracle Cloud split', 'MongoDB persistence'],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Oracle Cloud', 'MongoDB', 'Vercel'],
    programmingLanguages: ['TypeScript', 'JavaScript'],
    featured: true,
    includeInSchema: true,
    github: `${GITHUB_URL}/JobScrapper`,
    link: 'https://job-scrapper-tau-nine.vercel.app/',
    stars: null,
  },
  {
    title: 'Todo App Cloud Infrastructure',
    subtitle: 'Terraform and GCP automated delivery',
    year: '2026',
    category: 'devops',
    categoryLabel: 'DevOps · IaC',
    description:
      'Declarative Google Cloud Platform (GCP) infrastructure provisioned with Terraform IaC for a containerized Next.js and MongoDB application. Docker images build and deploy automatically through GitHub Actions CI/CD pipelines with zero manual console steps.',
    architectureNote:
      'Terraform modules define GCP networking, compute, and deployment targets declaratively. Every repository push triggers Docker container builds and automated rollout through GitHub Actions.',
    highlights: ['Declarative Terraform on GCP', 'Dockerized runtime', 'GitHub Actions CI/CD'],
    tech: ['Terraform', 'GCP', 'Docker', 'GitHub Actions', 'Next.js', 'MongoDB'],
    programmingLanguages: ['HCL', 'TypeScript'],
    featured: true,
    includeInSchema: true,
    github: `${GITHUB_URL}/todo_infrastructure`,
    stars: null,
  },
  {
    title: 'Z-Score University Finder',
    subtitle: 'ML-powered Sri Lankan university course recommender',
    year: '2025',
    category: 'ai',
    categoryLabel: 'Machine Learning · Web',
    description:
      'Machine learning web application recommending Sri Lankan state university courses from G.C.E. A/L Z-scores, academic streams, and districts. LightGBM regression and scikit-learn models run behind a Python FastAPI service connected to an instant-filter Next.js client.',
    architectureNote:
      'A Python FastAPI backend loads trained LightGBM and scikit-learn models to score course eligibility in real time, consumed by a responsive Next.js and Tailwind CSS frontend.',
    highlights: ['LightGBM + scikit-learn', 'Python FastAPI backend', '3 GitHub stars'],
    tech: ['Next.js', 'FastAPI', 'Python', 'LightGBM', 'scikit-learn', 'Tailwind CSS'],
    programmingLanguages: ['Python', 'TypeScript'],
    featured: true,
    includeInSchema: true,
    github: `${GITHUB_URL}/Z-ScoreUniFinder`,
    stars: 3,
  },
  {
    title: 'TripGo',
    subtitle: 'AI travel itinerary planner with geospatial guardrails',
    year: '2025',
    category: 'ai',
    categoryLabel: 'AI · Full-Stack',
    description:
      'Full-stack Next.js and TypeScript AI travel itinerary planner generating day-by-day plans with Leaflet road routing and NextAuth authentication. Every LLM recommendation passes GPS verification, bounding-box filtering, and haversine distance checks across Claude AI, OpenRouter, and local Ollama providers.',
    architectureNote:
      'Pluggable LLM providers (Claude AI, OpenRouter, and Ollama) feed a deterministic validation layer applying GPS, bounding-box, and haversine guardrails before rendering road routes on Leaflet.',
    highlights: ['Bounding-box + Haversine checks', 'Claude / OpenRouter / Ollama', 'Leaflet + NextAuth'],
    tech: ['Next.js', 'TypeScript', 'Claude AI', 'OpenRouter', 'Ollama', 'MongoDB', 'Leaflet', 'NextAuth'],
    programmingLanguages: ['TypeScript'],
    featured: true,
    includeInSchema: true,
    github: `${GITHUB_URL}/tripGo`,
    stars: null,
  },
  {
    title: 'LMS Cloud Infrastructure (AWS)',
    subtitle: 'Scalable AWS Terraform architecture',
    year: '2024',
    category: 'devops',
    categoryLabel: 'DevOps',
    description:
      'Terraform Infrastructure as Code for a scalable library management system on AWS featuring VPC, EC2 auto-scaling, RDS MySQL, ALB, S3, Lambda, CloudWatch monitoring, and GitHub Actions CI/CD.',
    tech: ['Terraform', 'AWS', 'EC2', 'RDS', 'Lambda', 'GitHub Actions'],
    programmingLanguages: ['HCL'],
    featured: false,
    includeInSchema: true,
    github: `${GITHUB_URL}/lms-infrastructure`,
    stars: 1,
  },
  {
    title: 'GlobalBooks Microservices ESB',
    subtitle: 'Event-driven book commerce',
    year: '2024',
    category: 'fullstack',
    categoryLabel: 'Microservices',
    description:
      'Enterprise Service Bus orchestrating order, payment, and shipping microservices using Node.js, Java Spring Boot, RabbitMQ, MongoDB, Docker, BPEL workflows, and OAuth2/JWT.',
    tech: ['Node.js', 'Java Spring Boot', 'RabbitMQ', 'MongoDB', 'Docker'],
    programmingLanguages: ['JavaScript', 'Java'],
    featured: false,
    includeInSchema: false,
    github: `${GITHUB_URL}/MicroServices-CourceWork`,
    stars: null,
  },
  {
    title: 'MovieHub',
    subtitle: 'Full-stack movie platform',
    year: '2025',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    description:
      'TypeScript frontend paired with C# .NET backend services, containerized and orchestrated locally with Docker Compose.',
    tech: ['TypeScript', 'C#', '.NET', 'Docker Compose'],
    programmingLanguages: ['TypeScript', 'C#'],
    featured: false,
    includeInSchema: false,
    github: `${GITHUB_URL}/movieHub`,
    stars: null,
  },
  {
    title: 'QReturn',
    subtitle: 'QR-based lost & found platform',
    year: '2025',
    category: 'fullstack',
    categoryLabel: 'Research',
    description:
      'Helps reconnect lost items, pets, and missing persons in Sri Lanka using QR tagging, Google Maps notifications, and privacy-first chat built with React, Node.js, and MongoDB.',
    tech: ['React', 'Node.js', 'MongoDB', 'Google Maps API'],
    programmingLanguages: ['JavaScript'],
    featured: false,
    includeInSchema: false,
    github: `${GITHUB_URL}/Chat-Qreturn`,
    stars: null,
  },
  {
    title: 'MERN To-Do (Dockerized)',
    subtitle: 'Containerized task manager',
    year: '2024',
    category: 'devops',
    categoryLabel: 'Web · Docker',
    description:
      'Full-stack MERN task manager with REST API packaged in Docker for consistent local development and deployment.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
    programmingLanguages: ['JavaScript'],
    featured: false,
    includeInSchema: false,
    github: `${GITHUB_URL}/Docker-Dev`,
    stars: 1,
  },
  {
    title: 'OnCloudOTP',
    subtitle: 'Email verification SaaS API',
    year: '2023',
    category: 'fullstack',
    categoryLabel: 'SaaS',
    description:
      'API-driven service on Google Cloud letting developers manage users and verify email validity via custom cURL endpoints built with PHP and MySQL.',
    tech: ['PHP', 'MySQL', 'cURL', 'Google Cloud'],
    programmingLanguages: ['PHP'],
    featured: false,
    includeInSchema: false,
    github: `${GITHUB_URL}/OnCloudOTP-SaaS`,
    stars: 1,
  },
  {
    title: 'Online Chat Application',
    subtitle: 'Real-time Ajax messaging',
    year: '2024',
    category: 'fullstack',
    categoryLabel: 'Web',
    description:
      'Lightweight PHP and MySQL chat app with contact management and live Ajax updates styled with Bootstrap.',
    tech: ['PHP', 'JavaScript', 'MySQL', 'Ajax', 'Bootstrap'],
    programmingLanguages: ['PHP', 'JavaScript'],
    featured: false,
    includeInSchema: false,
    github: `${GITHUB_URL}/ChatWebApplication-php`,
    stars: 1,
  },
];

// ── Schema.org Knowledge Graph Topics ───────────────────────────────────────

export const KNOWS_ABOUT: string[] = [
  'DevOps Engineering',
  'Software Engineering',
  'Cloud Architecture',
  'Kubernetes',
  'Docker',
  'Terraform',
  'Infrastructure as Code (IaC)',
  'Google Cloud Platform (GCP)',
  'Amazon Web Services (AWS)',
  'Oracle Cloud',
  'CI/CD Pipelines',
  'GitHub Actions',
  'Jenkins',
  'Bash Scripting',
  'Prometheus',
  'Grafana',
  'Next.js',
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'Python',
  'FastAPI',
  'Java Spring Boot',
  'C# .NET',
  'PHP',
  'RabbitMQ',
  'LightGBM',
  'scikit-learn',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'SQLite',
  'Vercel',
];
