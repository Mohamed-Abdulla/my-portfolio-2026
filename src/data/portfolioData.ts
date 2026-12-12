export interface IAbout {
  title: string;
  description: string;
  imgUrl: string; // Path to local asset
}

export interface IOffer {
  title: string;
  outcome: string;
  timeline: string;
  includes: string[];
}

export interface IProject {
  title: string;
  description: string;
  projectLink: string;
  codeLink: string;
  imgUrl: string; // Path to local asset
  tags: string[];
  featured?: boolean;
}

export interface ISkill {
  name: string;
  bgColor: string;
  icon: string; // Path to local asset or inline SVG
  category: "frontend" | "backend" | "devops" | "database" | "other";
}

export interface IWorkExperience {
  role: string;
  company: string;
  duration: string;
  location?: string;
  desc: string[];
}

export interface IExperienceTimeline {
  year: string;
  works: IWorkExperience[];
}

export interface IResumeData {
  name: string;
  title: string;
  subtitle: string;
  profileSummary: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  hashnode: string;
  portfolio: string;
  publishedApps: {
    name: string;
    url: string;
  }[];
  selectedHighlights: string[];
  areasOfExpertise: string[];
  skillsCategories: {
    category: string;
    skills: string[];
  }[];
  independentProjects: {
    title: string;
    subtitle: string;
    bullets: string[];
  }[];
  certifications: {
    title: string;
    issuer: string;
  }[];
  education: {
    degree: string;
    institution: string;
    duration: string;
    location: string;
    gpaOrGrade?: string;
  }[];
  awards: string[];
  interests: string[];
  languages: string[];
}

// ----------------------------------------------------
// PORTFOLIO AND RESUME STATIC DATABASE
// ----------------------------------------------------

export const resumeInfo: IResumeData = {
  name: "Mohamed Abdulla",
  title: "Full Stack Software Engineer · Product Reliability & End-to-End Delivery",
  subtitle: "4 Years Remote (Australian Company) · Client-Facing Ownership · Production Systems",
  profileSummary:
    "Full Stack Software Engineer with 4 years of remote experience at an Australian technology company, owning production systems across backend APIs, identity and access management, event-driven services, observability, incident response, and cross-platform mobile apps. I use Claude and Google Antigravity daily with custom agent rules, skills, and Graphify codebase graphs to ship faster, while reviewing every AI-generated change against real architecture, security, and maintainability standards.",
  email: "abdabdulla78@gmail.com",
  phone: "+91-6382344165",
  github: "https://github.com/Mohamed-Abdulla",
  linkedin: "https://www.linkedin.com/in/mohamed-abdulla-a4084922a/",
  hashnode: "https://mohamed786.hashnode.dev/",
  portfolio: "https://mohamedabdulla.vercel.app",
  publishedApps: [],
  selectedHighlights: [
    "**Rapid Cloud Platform Delivery:** Architected and shipped a multi-cloud deployment platform (Terraform, AWS Organizations, OCI Ubuntu VMs with isolated per-project user namespaces) within 3 weeks via AI-assisted workflows.",
    "**Production Mobile Scale:** Delivered a production Wellness & Fitness App (4K+ users, 1.5+ years live) and an enterprise Workforce Attendance Platform using Flutter (iOS & Android), FastAPI, and Oracle.",
    "**Zero-Trust Security Architecture:** Implemented enterprise IAM and secrets management with Kong, Keycloak, OAuth2, OIDC, JWT, RBAC, HashiCorp Vault, AWS Secrets Manager, and encrypted payload exchange.",
    "**Production Reliability:** Built centralized observability, health checks, and incident response pipelines using ELK Stack, Filebeat, and Uptime Kuma.",
    "**AI-Native Engineering Velocity:** Compressed an estimated 6-month client project scope to ~8 weeks using reusable agent rules, skills, and Graphify codebase knowledge graphs with engineering-led validation.",
  ],
  areasOfExpertise: [
    "AI-Native Engineering (Claude, Google Antigravity, Agent Rules & Skills, Graphify)",
    "System Design & Microservices",
    "Event-Driven Systems (Kafka, RabbitMQ, ActiveMQ)",
    "Cloud & Infrastructure Automation (Terraform, AWS, OCI, Cloudflare)",
    "Identity & Zero-Trust Security (Kong, Keycloak, OAuth2, OIDC, Vault)",
    "Backend Architecture (FastAPI, NestJS, Node.js, Spring Boot)",
    "Database Optimization (PostgreSQL, MySQL, Oracle, Redis, Elasticsearch)",
    "Observability & Reliability (ELK Stack, Filebeat, Uptime Kuma)",
    "Mobile Development (Flutter iOS & Android)",
    "Modern Web & SEO (Next.js, React, Tailwind CSS)",
  ],
  skillsCategories: [
    {
      category: "AI Engineering",
      skills: ["Agentic Development", "Claude", "Google Antigravity", "Agent Rules & Skills", "Graphify"],
    },
    {
      category: "Architecture",
      skills: ["System Design", "API Design", "Event-Driven Architecture", "Microservices"],
    },
    {
      category: "Languages",
      skills: ["TypeScript", "JavaScript", "Python", "Java", "Dart"],
    },
    {
      category: "Backend",
      skills: [
        "FastAPI",
        "Node.js",
        "NestJS",
        "Express.js",
        "Spring Boot",
        "Prisma",
        "Drizzle",
        "Sequelize",
        "GraphQL",
      ],
    },
    {
      category: "Frontend",
      skills: ["Next.js", "React", "Tailwind CSS", "SEO"],
    },
    {
      category: "Mobile",
      skills: ["Flutter (iOS & Android)"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "Redis", "Elasticsearch"],
    },
    {
      category: "Messaging",
      skills: ["Kafka", "RabbitMQ", "ActiveMQ"],
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "Terraform",
        "AWS",
        "Oracle Cloud Infrastructure (OCI)",
        "Cloudflare",
        "Docker",
        "Docker Swarm",
        "Nginx",
        "CI/CD",
        "Linux/VM Hardening",
        "User Namespace Isolation",
      ],
    },
    {
      category: "Security",
      skills: [
        "Keycloak",
        "Kong",
        "OAuth2",
        "OIDC",
        "JWT",
        "RBAC",
        "HashiCorp Vault",
        "AWS Secrets Manager",
        "Encryption",
      ],
    },
    {
      category: "Monitoring & Quality",
      skills: [
        "ELK Stack",
        "Filebeat",
        "Uptime Kuma",
        "API & Regression Testing",
        "OpenAPI/Postman",
        "Jest (AI-assisted)",
      ],
    },
  ],
  independentProjects: [
    {
      title: "Wattflow",
      subtitle: "High-Throughput Energy Processing & BFF Platform",
      bullets: [
        "Engineered an energy consumption processing system using Spring Boot, Apache Kafka, Kong API Gateway, Keycloak + Redis Web BFF, gRPC, and a Swagger developer portal with Next.js Web and Flutter clients.",
        "Load-tested Kafka-based streaming workflows and achieved a measured throughput of 40,000 records per second.",
      ],
    },
    {
      title: "AI-Native Media & Studio Pipeline",
      subtitle: "claude-faceless-shorts-creator · Automated Video Studio",
      bullets: [
        "Built an automated video creation studio using Remotion TSX, Edge-TTS neural voices, and a Vite + React Studio UI driven by agentic workflows.",
      ],
    },
  ],
  certifications: [
    {
      title: "Building Scalable Java Microservices with Spring Boot and Spring Cloud",
      issuer: "Google Cloud",
    },
  ],
  education: [
    {
      degree: "B.Tech in Information Technology (GPA: 8.0/10)",
      institution: "Francis Xavier Engineering College",
      duration: "2022 – 2025",
      location: "Tirunelveli (Autonomous institution · Completed concurrently with full-time remote employment)",
    },
    {
      degree: "Diploma in Electrical and Electronics Engineering (94%)",
      institution: "Sankar Polytechnic College",
      duration: "2017 – 2020",
      location: "Tirunelveli",
    },
  ],
  awards: [
    "Awarded the Buddy Professional Award in 2nd year of B.Tech for professionalism, collaboration, and peer leadership",
    "Selected for the highest-paid internship in the cohort based on technical skills, interview performance, and practical engineering capability",
  ],
  interests: [
    "System Design & Architecture",
    "Cloud & Infrastructure Automation",
    "AI-Native Engineering",
    "Technical Writing",
  ],
  languages: ["English (Professional)", "Tamil (Native)"],
};

export const aboutsData: IAbout[] = [
  {
    title: "End-to-End Full Stack Ownership",
    description:
      "I own production systems from pre-sales discovery and architecture through backend APIs, IAM, databases, and responsive web or mobile interfaces.",
    imgUrl: "/assets/bgIMG.png",
  },
  {
    title: "Cloud & Infrastructure Architect",
    description:
      "I automate multi-cloud provisioning with Terraform, AWS Organizations, OCI VM hardening, Cloudflare DNS, Docker Swarm, and Nginx.",
    imgUrl: "/assets/docker.svg",
  },
  {
    title: "Production Mobile Engineering",
    description:
      "I build and operate cross-platform Flutter iOS and Android apps serving thousands of active users with real-time sync, payments, and RBAC.",
    imgUrl: "/assets/mobile.png",
  },
  {
    title: "AI-Native Delivery & Reliability",
    description:
      "I pair Claude, Google Antigravity, reusable agent rules/skills, and Graphify with ELK observability and zero-trust security standards.",
    imgUrl: "/assets/circle.svg",
  },
];

export const projectsData: IProject[] = [
  {
    title: "Cloud Deployment & Infrastructure Automation Platform",
    description:
      "Flagship multi-cloud platform delivered in 3 weeks. Automates Terraform provisioning, AWS Organizations, OCI Ubuntu VM hardening with isolated per-project user namespaces, GitHub PAT workflows, Cloudflare DNS, and Kong/Keycloak security.",
    projectLink: "#",
    codeLink: "#",
    imgUrl: "/assets/docker.svg",
    tags: ["Cloud & DevOps", "Backend/Services", "Featured"],
    featured: true,
  },
  {
    title: "Wellness & Fitness App",
    description:
      "Production Flutter iOS & Android application serving 4K+ users for 1.5+ years. Features AI-powered meal recommendations, gamification modules, subscriptions, and payment gateway integrations.",
    projectLink: "#",
    codeLink: "#",
    imgUrl: "/assets/mobile.png",
    tags: ["Mobile App", "Full Stack", "Featured"],
    featured: true,
  },
  {
    title: "Workforce Attendance Platform",
    description:
      "Enterprise mobile and backend platform built with Flutter, FastAPI, and Oracle. Delivers real-time shift tracking and granular role-based access control for field personnel, supervisors, and administrators.",
    projectLink: "#",
    codeLink: "#",
    imgUrl: "/assets/flutter.svg",
    tags: ["Mobile App", "Backend/Services", "Featured"],
    featured: true,
  },
  {
    title: "Financial Claims Platform",
    description:
      "Backend and enterprise integration platform featuring automated Xero API synchronization and webhook-driven invoice automation workflows for production financial operations.",
    projectLink: "#",
    codeLink: "#",
    imgUrl: "/assets/fastapi.svg",
    tags: ["Backend/Services", "Featured"],
    featured: true,
  },
  {
    title: "Wattflow Energy Processing",
    description:
      "High-throughput distributed energy processing system built with Spring Boot, Apache Kafka (40,000 records/sec), Kong API Gateway, Keycloak + Redis Web BFF, gRPC, Swagger Portal, Next.js Web, and Flutter App.",
    projectLink: "https://github.com/Mohamed-Abdulla/wattflow-web",
    codeLink: "https://github.com/Mohamed-Abdulla/wattflow-web",
    imgUrl: "/assets/kafka.svg",
    tags: ["Backend/Services", "Full Stack", "Featured"],
    featured: true,
  },
  {
    title: "Colakin Corporate Platform",
    description:
      "Designed and engineered a 40+ page Next.js corporate platform featuring structured SEO architecture, GDPR-compliant cookie consent, and Google Analytics integration.",
    projectLink: "https://colakin.com/",
    codeLink: "https://github.com/Mohamed-Abdulla/colakin-next",
    imgUrl: "/assets/nextjs.png",
    tags: ["Full Stack", "Featured"],
    featured: true,
  },
  {
    title: "AI-Native Media & Studio Pipeline",
    description:
      "claude-faceless-shorts-creator: Automated vertical video production studio built with Remotion TSX, Edge-TTS neural voices, a Vite + React Studio UI, and structured agentic workflows.",
    projectLink: "https://github.com/Mohamed-Abdulla/claude-faceless-shorts-creator",
    codeLink: "https://github.com/Mohamed-Abdulla/claude-faceless-shorts-creator",
    imgUrl: "/assets/react.png",
    tags: ["AI Engineering", "Full Stack", "Featured"],
    featured: true,
  },
  {
    title: "AidMesh Aid Coordination Platform",
    description:
      "Real-time event-driven aid coordination microservices built with NestJS, Apache Kafka, RabbitMQ, Keycloak, and Kong API Gateway for high-concurrency dispatch.",
    projectLink: "https://github.com/Mohamed-Abdulla",
    codeLink: "https://github.com/Mohamed-Abdulla",
    imgUrl: "/assets/nestjs.svg",
    tags: ["Backend/Services", "Featured"],
    featured: true,
  },
  {
    title: "Centralized Observability & Alerting",
    description:
      "Production monitoring and log aggregation stack built with Docker Compose, ELK Stack, Filebeat, and Uptime Kuma for real-time health checks and incident response.",
    projectLink: "https://github.com/Mohamed-Abdulla/monitoring-alerting",
    codeLink: "https://github.com/Mohamed-Abdulla/monitoring-alerting",
    imgUrl: "/assets/elasticsearch.svg",
    tags: ["Cloud & DevOps", "Backend/Services", "Featured"],
    featured: true,
  },
];

export const skillsData: ISkill[] = [
  // Frontend
  { name: "React", bgColor: "#edf2f8", icon: "/assets/react.png", category: "frontend" },
  { name: "Next.js", bgColor: "#edf2f8", icon: "/assets/nextjs_icon.png", category: "frontend" },
  { name: "TypeScript", bgColor: "#edf2f8", icon: "/assets/typescript.png", category: "frontend" },
  { name: "JavaScript", bgColor: "#edf2f8", icon: "/assets/javascript.png", category: "frontend" },
  { name: "Tailwind CSS", bgColor: "#edf2f8", icon: "/assets/twind.png", category: "frontend" },
  // Backend & Languages
  { name: "Node.js", bgColor: "#edf2f8", icon: "/assets/node.png", category: "backend" },
  { name: "NestJS", bgColor: "#edf2f8", icon: "/assets/nestjs.svg", category: "backend" },
  { name: "FastAPI", bgColor: "#edf2f8", icon: "/assets/fastapi.svg", category: "backend" },
  { name: "Python", bgColor: "#edf2f8", icon: "/assets/python.svg", category: "backend" },
  { name: "Java", bgColor: "#edf2f8", icon: "/assets/java.svg", category: "backend" },
  { name: "GraphQL", bgColor: "#edf2f8", icon: "/assets/graphql.png", category: "backend" },
  // DevOps / Messaging
  { name: "Docker", bgColor: "#edf2f8", icon: "/assets/docker.svg", category: "devops" },
  { name: "Kafka", bgColor: "#edf2f8", icon: "/assets/kafka.svg", category: "devops" },
  { name: "RabbitMQ", bgColor: "#edf2f8", icon: "/assets/rabbitmq.svg", category: "devops" },
  { name: "Nginx", bgColor: "#edf2f8", icon: "/assets/nginx.svg", category: "devops" },
  { name: "Kong Gateway", bgColor: "#edf2f8", icon: "/assets/kong.svg", category: "devops" },
  { name: "Keycloak", bgColor: "#edf2f8", icon: "/assets/keycloak.svg", category: "devops" },
  { name: "Elasticsearch", bgColor: "#edf2f8", icon: "/assets/elasticsearch.svg", category: "devops" },
  // Databases
  { name: "PostgreSQL", bgColor: "#edf2f8", icon: "/assets/postgresql.svg", category: "database" },
  { name: "Oracle", bgColor: "#edf2f8", icon: "/assets/oracle.svg", category: "database" },
  { name: "Redis", bgColor: "#edf2f8", icon: "/assets/redis.svg", category: "database" },
  // Mobile / Other
  { name: "Flutter", bgColor: "#edf2f8", icon: "/assets/flutter.svg", category: "other" },
  { name: "Git", bgColor: "#edf2f8", icon: "/assets/git.png", category: "other" },
];

export const experienceTimeline: IExperienceTimeline[] = [
  {
    year: "2022 – 2026",
    works: [
      {
        role: "Full Stack Software Engineer",
        company: "Colakin",
        duration: "11/2022 – 11/2026 · Full-Time",
        location: "Full-Time · Remote (Australia)",
        desc: [
          "**Cloud Deployment & Infrastructure Automation Platform:** Architected and delivered a multi-cloud deployment platform in 3 weeks via AI-assisted workflows using Terraform, AWS Organizations, OCI Ubuntu VM hardening with isolated per-project user namespaces, GitHub PAT automation, Cloudflare DNS, and Kong/Keycloak.",
          "**Wellness & Fitness App (Flutter, iOS & Android):** Led backend and mobile architecture for a production wellness and fitness application (4K+ users, 1.5+ years live) with AI-powered meal recommendations, gamification, subscriptions, and payment processing.",
          "**Workforce Attendance Platform (Flutter, FastAPI, Oracle):** Designed an enterprise attendance platform with real-time shift tracking and role-based access control for field personnel, supervisors, and administrators.",
          "**Financial Claims Platform:** Led backend implementation and delivered the platform for production demonstration; integrated Xero for automated invoice processing with API sync and webhook-driven workflows.",
          "**Zero-Trust Security & IAM:** Architected authentication and authorization with Kong, Keycloak, OAuth2, OIDC, JWT, and RBAC; managed secrets with HashiCorp Vault and AWS Secrets Manager; implemented encrypted payload handling and secure data exchange.",
          "**Distributed Systems & Databases:** Designed event-driven workflows with Kafka and RabbitMQ; optimized PostgreSQL, MySQL, and Oracle for transactional workloads.",
          "**Observability & DevOps:** Built ELK-based observability with Filebeat and Uptime Kuma for production logging, health checks, and incident response; managed Docker, Docker Swarm, Nginx, and CI/CD pipelines.",
          "**Web & SEO:** Built the Next.js foundation of colakin.com, a 40+ page SEO-optimized site with cookie consent and Google Analytics.",
          "**Client-Facing & Solution Ownership:** Collaborated asynchronously across timezones with Australian stakeholders, translating business requirements into technical specifications, architecture evaluations, and implementation plans.",
          "**AI-Native Engineering & Quality:** Leveraged Claude, Google Antigravity, reusable agent rules/skills, and Graphify codebase knowledge graphs to compress a 6-month scope to ~8 weeks while validating output against architecture, security, OpenAPI/Postman, API & regression testing, and Jest (AI-assisted) standards.",
        ],
      },
    ],
  },
  {
    year: "2022",
    works: [
      {
        role: "Software Developer",
        company: "Kasadsara Tech",
        duration: "09/2022 – 11/2022 · Part-Time",
        location: "India",
        desc: [
          "Developed backend APIs and Next.js frontend features for internal and client-facing systems.",
          "Built a User Timesheet Management System with a Kanban-style workflow for tracking hours and project allocation.",
          "Contributed to the corporate website remodel, improving structure, responsiveness, and performance.",
        ],
      },
    ],
  },
];

export const testimonialsData = [
  {
    name: "Sarah",
    company: "Netflix (Mock Client)",
    feedback:
      "Mohamed is an outstanding engineer! He has an exceptional eye for system design and builds extremely fast, reliable full-stack and mobile products.",
    imgUrl: "/assets/circle.svg",
  },
  {
    name: "Mark",
    company: "Facebook (Mock Client)",
    feedback:
      "Excellent developer. His grasp of complex distributed pipelines (Kafka/RabbitMQ) and custom authentication frameworks is top notch.",
    imgUrl: "/assets/circle.svg",
  },
];

export const brandsData = [
  { name: "Spotify", imgUrl: "/assets/circle.svg" },
  { name: "Skype", imgUrl: "/assets/circle.svg" },
  { name: "Bolt", imgUrl: "/assets/circle.svg" },
  { name: "New Balance", imgUrl: "/assets/circle.svg" },
];

export const offersData: IOffer[] = [
  {
    title: "AI-native MVP sprint",
    outcome: "A working, deployed product your first users can try.",
    timeline: "2-4 weeks",
    includes: [
      "Next.js front end with a FastAPI or Node backend",
      "Auth, database and payments where the product needs them",
      "Cloud deployment with CI/CD",
      "Handover notes and a walkthrough call",
    ],
  },
  {
    title: "Flutter app plus backend",
    outcome: "An iOS and Android app, with the backend it runs on.",
    timeline: "Scope agreed up front",
    includes: [
      "One Flutter codebase for both stores",
      "Login, subscriptions and payments",
      "API and database built for the app",
      "Release support for the App Store and Google Play",
    ],
  },
  {
    title: "Cloud, auth and security setup",
    outcome: "Infrastructure that is repeatable, secured and monitored.",
    timeline: "Starts with a short audit",
    includes: [
      "Terraform on AWS or Oracle Cloud",
      "Keycloak, Kong and OAuth2/OIDC sign-in",
      "Secrets in Vault or AWS Secrets Manager",
      "CI/CD, logging and uptime monitoring",
    ],
  },
];
