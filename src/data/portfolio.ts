export interface SkillItem {
  name: string;
  category: "Languages" | "Frontend" | "Backend" | "Databases" | "AI & DevOps";
  level?: number;
  highlight?: boolean;
}

export interface TimelineEntry {
  id: string;
  kind: "experience" | "education";
  role: string;
  organization: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  iconName: "code" | "layout" | "layers" | "brain" | "smartphone";
}

export type ProjectCategory = "AI & Data" | "Full-Stack" | "Enterprise";

export interface FeaturedSystem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  architecture: string;
  highlights: string[];
  tech: string[];
  repoUrl: string;
  accentFrom: string;
  accentTo: string;
  metricsLabel: string;
}

export const PROFILE = {
  brand: "chamudika.dev",
  shortName: "Chamudika De Silva",
  fullName: "Hasini Chamudika De Silva",
  greeting: "Hello, I'm",
  headlineRoles: [
    "Full Stack Software Engineer",
    "Enterprise App Architect",
    "AI & Mobile App Developer",
    "UI/UX & Web Engineer",
    "Computer Vision Explorer",
  ],
  bioLead:
    "Software engineer crafting sleek, resilient, and user-focused web, mobile, and AI-powered solutions—bridging thoughtful interfaces, scalable APIs, and intelligent data-driven systems.",
  bioExtended: [
    "I thrive across the entire software lifecycle, from designing responsive web and mobile interfaces and engineering clean APIs to managing relational and NoSQL databases, containerizing workloads, and shipping production systems.",
    "Currently working as a Software Engineer at People's Bank while pursuing an MSc in Enterprise Application Development, building on my full-stack foundation at Senska Software Solutions and actively exploring applied AI and computer vision.",
    "Always eager to collaborate on ambitious digital products, enterprise platforms, mobile apps, and AI solutions.",
  ],
  location: "Sri Lanka · Remote & Global",
  availability: "Open for collaborations & freelance builds",
  contact: {
    phone: "+94778494038",
    phoneDisplay: "+94 77 849 4038",
    whatsappUrl: "https://wa.me/94778494038",
    email: "hasinichamudika@gmail.com",
    github: "https://github.com/ChamudikaDeSilva",
    linkedin: "https://www.linkedin.com/in/hasini-chamudika-de-silva-64b379182",
    facebook: "https://web.facebook.com/chamudika.desilva.3/",
  },
  portrait: "/images/profile.png",
  avatar: "/images/avatar.png",
};

export const HERO_METRICS = [
  { value: 3, suffix: "+", label: "Years Industry Engineering" },
  { value: 30, suffix: "+", label: "GitHub Repositories" },
  { value: 25, suffix: "+", label: "Stack Technologies" },
  { value: 5, suffix: "", label: "Core Disciplines" },
];

export const MARQUEE_ROW_ONE = [
  "TypeScript",
  "Next.js",
  "React & React Native",
  "Spring Boot",
  "Laravel",
  "Node.js",
  "FastAPI",
  "Python",
  "Java",
  "Docker",
];

export const MARQUEE_ROW_TWO = [
  "Enterprise Systems",
  "AI Development",
  "Mobile Applications",
  "Computer Vision",
  "REST Architecture",
  "UI/UX Engineering",
  "Tailwind CSS",
  "MongoDB & MySQL",
  "AWS Cloud",
  "Angular & Vue.js",
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "peoples-bank-se",
    kind: "experience",
    role: "Software Engineer",
    organization: "People's Bank",
    period: "2026 Feb — Present",
    badge: "Current Role",
    summary:
      "Engineering reliable, secure banking and enterprise software systems supporting core digital workflows and customer-facing financial services.",
    highlights: [
      "Building and maintaining mission-critical banking applications with high reliability and security standards",
      "Collaborating across cross-functional engineering teams on enterprise integrations and API services",
      "Applying clean architecture, modern frameworks, and rigorous code quality practices",
    ],
  },
  {
    id: "senska-eng",
    kind: "experience",
    role: "Full Stack Software Engineer",
    organization: "Senska Software Solutions Pvt Ltd",
    period: "2023 Oct — 2026 Jan",
    badge: "Experience",
    summary:
      "Architected and shipped end-to-end web applications, enterprise workflows, and responsive digital products across modern frontend and backend stacks.",
    highlights: [
      "Full-stack feature delivery across API services, relational databases, and modern UI layers",
      "Collaborated on scalable enterprise integrations, clean code practices, and UI/UX polish",
      "Optimized application performance, maintainability, and responsiveness across platforms",
    ],
  },
  {
    id: "msc-ead",
    kind: "education",
    role: "MSc in Enterprise Application Development",
    organization: "Postgraduate Studies",
    period: "Currently Pursuing",
    badge: "Postgraduate",
    summary:
      "Deepening mastery in distributed enterprise software architecture, cloud-native systems, microservices, and intelligent data-driven applications.",
    highlights: [
      "Enterprise design patterns, microservices, and resilient backend systems",
      "Applied AI integrations, machine learning pipelines, and computer vision research",
    ],
  },
  {
    id: "bsc-jaffna",
    kind: "education",
    role: "BSc in Information Technology (Second Class)",
    organization: "University of Jaffna",
    period: "2020 — 2023",
    badge: "Graduated",
    summary:
      "Strong academic foundation in software engineering, web technologies, databases, algorithms, and applied computing projects.",
    highlights: [
      "Built full-stack academic and real-world projects across Java, PHP, Python, and JS",
      "Graduated with Second Class Honours in Information Technology",
    ],
  },
];

export const SKILLS: SkillItem[] = [
  { name: "HTML5", category: "Frontend", level: 85, highlight: true },
  { name: "CSS3 & Tailwind", category: "Frontend", level: 80, highlight: true },
  { name: "PHP", category: "Languages", level: 80 },
  { name: "JavaScript", category: "Languages", level: 75, highlight: true },
  { name: "TypeScript", category: "Languages", level: 80, highlight: true },
  { name: "Laravel", category: "Backend", level: 75, highlight: true },
  { name: "AJAX & jQuery", category: "Frontend", level: 75 },
  { name: "Spring Boot", category: "Backend", level: 70, highlight: true },
  { name: "AngularJS", category: "Frontend", level: 70 },
  { name: "Angular", category: "Frontend", level: 65 },
  { name: "MERN Stack", category: "Backend", level: 60 },
  { name: "React & Next.js", category: "Frontend", level: 80, highlight: true },
  { name: "Java", category: "Languages", level: 75, highlight: true },
  { name: "Python", category: "Languages", level: 75, highlight: true },
  { name: "Node.js & Express", category: "Backend", level: 70 },
  { name: "FastAPI", category: "Backend", level: 70 },
  { name: "Vue.js", category: "Frontend", level: 65 },
  { name: "React Native", category: "Frontend", level: 70, highlight: true },
  { name: "C# / C++ / C", category: "Languages", level: 65 },
  { name: "MySQL & MariaDB", category: "Databases", level: 80, highlight: true },
  { name: "MongoDB", category: "Databases", level: 70 },
  { name: "Docker", category: "AI & DevOps", level: 70, highlight: true },
  { name: "AWS", category: "AI & DevOps", level: 65 },
  {
    name: "Computer Vision & ML",
    category: "AI & DevOps",
    level: 70,
    highlight: true,
  },
  { name: "Git & Figma", category: "AI & DevOps", level: 80 },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    number: "01",
    title: "Web Design & Development",
    tagline: "High-craft responsive websites & interactive frontends",
    description:
      "I craft modern websites using diverse frameworks and stacks. From kinetic editorial layouts to robust full-stack functionality, every build is engineered for speed, responsiveness, and lasting visual impact.",
    deliverables: [
      "Next.js & React Apps",
      "Responsive Design",
      "Performance Engineering",
    ],
    iconName: "code",
  },
  {
    id: "ui-ux",
    number: "02",
    title: "UI/UX Design",
    tagline: "Human-centered flows & refined visual interfaces",
    description:
      "Focused on clarity and delight, I translate complex business requirements into intuitive digital interfaces and Figma prototypes that captivate users and boost engagement.",
    deliverables: [
      "Design Systems",
      "Interactive Prototyping",
      "Micro-interactions",
    ],
    iconName: "layout",
  },
  {
    id: "web-systems",
    number: "03",
    title: "Web System Development",
    tagline: "Scalable enterprise applications & custom integrations",
    description:
      "Specializing in full-stack web systems, I design and develop resilient architectures that streamline workflows—from ERP modules and RESTful microservices to secure enterprise platforms.",
    deliverables: [
      "Spring Boot & Laravel",
      "REST APIs & Auth",
      "Database Architecture",
    ],
    iconName: "layers",
  },
  {
    id: "ai-dev",
    number: "04",
    title: "AI Development",
    tagline: "Intelligent workflows, machine learning & computer vision",
    description:
      "I build practical AI-powered applications integrating machine learning models, LLM workflows, anomaly detection, and computer vision pipelines into real-world web and backend systems.",
    deliverables: [
      "ML & Python Pipelines",
      "Computer Vision",
      "LLM App Integrations",
    ],
    iconName: "brain",
  },
  {
    id: "mobile-apps",
    number: "05",
    title: "Mobile Applications",
    tagline: "Cross-platform native experiences & connected mobile UIs",
    description:
      "Developing responsive, smooth cross-platform mobile applications with React Native backed by scalable APIs—delivering consistent experiences across iOS and Android devices.",
    deliverables: [
      "React Native",
      "Cross-Platform UI",
      "API & Push Integration",
    ],
    iconName: "smartphone",
  },
];

export const FEATURED_SYSTEMS: FeaturedSystem[] = [
  {
    id: "studymate",
    title: "StudyMate AI",
    subtitle: "Smart Notes & Quiz Generator",
    category: "AI & Data",
    categoryLabel: "AI & EdTech · TypeScript",
    description:
      "An AI-powered learning assistant that transforms study materials into structured smart notes and interactive quizzes for active recall.",
    architecture:
      "Typed React & TypeScript interface paired with structured AI prompt pipelines and interactive quiz state.",
    highlights: [
      "Automated note summarization and concept structuring",
      "Dynamic interactive quiz generation for self-assessment",
      "Clean, responsive TypeScript client architecture",
    ],
    tech: ["TypeScript", "AI Workflows", "React", "UI Engineering"],
    repoUrl: "https://github.com/ChamudikaDeSilva/StudyMate",
    accentFrom: "from-rose-500/25",
    accentTo: "to-indigo-500/20",
    metricsLabel: "AI Study Engine",
  },
  {
    id: "cricket-analytics",
    title: "Cricket Analytics & Vision",
    subtitle: "Match Telemetry & Computer Vision",
    category: "AI & Data",
    categoryLabel: "Computer Vision · Python + TS",
    description:
      "Exploring sports analytics and computer vision to extract tactical insights from cricket data, paired with a dedicated TypeScript visualization frontend.",
    architecture:
      "Python computer-vision & analytics backend feeding a decoupled TypeScript dashboard.",
    highlights: [
      "Decoupled Python analytics engine and TypeScript web client",
      "Computer vision experimentation for cricket match footage & metrics",
      "Interactive data presentation for tactical performance review",
    ],
    tech: ["Python", "Computer Vision", "TypeScript", "Data Visualization"],
    repoUrl: "https://github.com/ChamudikaDeSilva/cricket-analytics",
    accentFrom: "from-cyan-500/25",
    accentTo: "to-emerald-500/20",
    metricsLabel: "Vision Pipeline",
  },
  {
    id: "glamora-erp",
    title: "Glamora Enterprise ERP",
    subtitle: "Laravel ERP & Spring Boot Microservices",
    category: "Enterprise",
    categoryLabel: "Enterprise Systems · PHP + Java",
    description:
      "Modular enterprise resource planning suite combining Laravel business operations with a dedicated Spring Boot product microservice.",
    architecture:
      "Polyglot enterprise backend bridging Laravel ERP modules and Java Spring Boot product services.",
    highlights: [
      "Separated product domain service built in Java Spring Boot",
      "Core ERP workflows and business logic powered by Laravel",
      "Designed for modular enterprise scalability across services",
    ],
    tech: ["Laravel", "Spring Boot", "Java", "PHP", "MySQL"],
    repoUrl: "https://github.com/ChamudikaDeSilva/glamora-laravel-erp",
    accentFrom: "from-violet-500/25",
    accentTo: "to-fuchsia-500/20",
    metricsLabel: "Polyglot ERP",
  },
  {
    id: "virtual-tryon",
    title: "Virtual Try-On Platform",
    subtitle: "Interactive Try-On, Admin & Java Core",
    category: "Full-Stack",
    categoryLabel: "Full-Stack Product · TS + Java",
    description:
      "End-to-end virtual try-on ecosystem featuring a TypeScript consumer app, administrative management portal, and Java backend service.",
    architecture:
      "Three-tier modular repository split across consumer UI, admin operations, and Java API core.",
    highlights: [
      "Dedicated TypeScript storefront and try-on user experience",
      "Separate administrative dashboard for catalog & operational control",
      "Robust Java backend orchestrating core domain APIs",
    ],
    tech: ["TypeScript", "Java", "Admin Console", "REST API"],
    repoUrl: "https://github.com/ChamudikaDeSilva/tryon_frontend",
    accentFrom: "from-amber-500/25",
    accentTo: "to-rose-500/20",
    metricsLabel: "3-Service Platform",
  },
  {
    id: "pamonas-harvest",
    title: "Pamona's Harvest Haven",
    subtitle: "Organic E-Commerce + Inventory ERP",
    category: "Full-Stack",
    categoryLabel: "Full-Stack Commerce · React",
    description:
      "A complete organic food e-commerce storefront paired with a dedicated administrative console for real-time inventory management and order workflows.",
    architecture:
      "Multi-app frontend architecture splitting customer storefront and admin inventory control.",
    highlights: [
      "Customer-facing React e-commerce catalog and shopping experience",
      "Companion admin panel & inventory management application",
      "Synchronized product availability and order tracking workflows",
    ],
    tech: ["React", "JavaScript", "Admin ERP", "E-Commerce"],
    repoUrl:
      "https://github.com/ChamudikaDeSilva/Pamonas-Harvest-Haven-Frontend-React",
    accentFrom: "from-emerald-500/25",
    accentTo: "to-teal-500/20",
    metricsLabel: "Storefront + Admin",
  },
  {
    id: "anomaly-detection",
    title: "Anomaly Detection System",
    subtitle: "Isolation Forest ML + Laravel + React",
    category: "AI & Data",
    categoryLabel: "Applied ML · Python + Web",
    description:
      "Dataset anomaly detection engine powered by Python (Pandas, NumPy, Scikit-Learn Isolation Forest) orchestrated through Laravel and visualized in React.",
    architecture:
      "ML inference worker in Python integrated with Laravel API gateway and React analytics UI.",
    highlights: [
      "Unsupervised outlier detection via Scikit-Learn Isolation Forest",
      "Data preprocessing pipeline built with Pandas & NumPy",
      "Laravel backend orchestration connected to a React frontend",
    ],
    tech: ["Python", "Scikit-Learn", "Laravel", "React", "Pandas"],
    repoUrl: "https://github.com/ChamudikaDeSilva/Anomaly-Detection-System",
    accentFrom: "from-sky-500/25",
    accentTo: "to-blue-600/20",
    metricsLabel: "Isolation Forest",
  },
  {
    id: "lauras-cuisine",
    title: "Laura's Cuisine Platform",
    subtitle: "Restaurant Booking & Hospitality System",
    category: "Full-Stack",
    categoryLabel: "Hospitality · Spring Boot",
    description:
      "A full-stack restaurant website and table reservation system built with Spring Boot and responsive Bootstrap interfaces.",
    architecture:
      "Spring Boot MVC & booking service coupled with responsive customer-facing pages.",
    highlights: [
      "Real-time table booking workflow with Spring Boot backend",
      "Responsive dining showcase and menu presentation",
      "Structured server-side reservation validation",
    ],
    tech: ["Spring Boot", "Java", "Bootstrap", "REST"],
    repoUrl: "https://github.com/ChamudikaDeSilva/Laura-s-Cuisine",
    accentFrom: "from-orange-500/25",
    accentTo: "to-amber-500/20",
    metricsLabel: "Booking System",
  },
  {
    id: "spring-react-jwt",
    title: "Spring Boot + React JWT Core",
    subtitle: "Stateless Token Auth & RBAC Blueprint",
    category: "Enterprise",
    categoryLabel: "Security · Java + React",
    description:
      "Production-oriented authentication architecture integrating Spring Security JWT token flows with a modern React client.",
    architecture:
      "Stateless JWT verification filter chain in Spring Boot paired with protected React routes.",
    highlights: [
      "Stateless JWT authentication & Spring Security filter chain",
      "Protected React client state and authenticated API requests",
      "Reusable foundation for enterprise multi-role systems",
    ],
    tech: ["Spring Boot", "Java", "JWT", "React"],
    repoUrl: "https://github.com/ChamudikaDeSilva/spring-boot-react-jwt",
    accentFrom: "from-indigo-500/25",
    accentTo: "to-cyan-500/20",
    metricsLabel: "JWT Security",
  },
  {
    id: "autism-prediction-ml",
    title: "Autism Prediction ML",
    subtitle: "Behavioral Assessment Classification Pipeline",
    category: "AI & Data",
    categoryLabel: "Machine Learning · Python",
    description:
      "End-to-end Python machine learning pipeline predicting Autism Spectrum Disorder from behavioral and demographic screening features.",
    architecture:
      "Feature engineering & RandomOverSampler balancing feeding Logistic Regression, XGBoost, and SVM classifiers.",
    highlights: [
      "Data cleaning, age-group engineering, and interaction feature aggregation",
      "Class imbalance mitigation with RandomOverSampler and multi-model comparison",
      "Evaluated across Logistic Regression, XGBoost, and SVM with visualizations",
    ],
    tech: ["Python", "XGBoost", "Scikit-Learn", "Pandas", "Imbalanced-Learn"],
    repoUrl: "https://github.com/ChamudikaDeSilva/Autism-Prediction-Model",
    accentFrom: "from-teal-500/25",
    accentTo: "to-violet-500/20",
    metricsLabel: "ML Classification",
  },
];
