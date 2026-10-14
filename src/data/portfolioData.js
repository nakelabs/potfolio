export const personalInfo = {
  name: "Ekan Akpan",
  role: "Software Engineer",
  subRole: "Software Engineer & Security-Conscious Engineer",
  location: "Abuja, Nigeria",
  timezone: "WAT (UTC+1)",
  email: "idemekan20@gmail.com",
  phone: "+234 810 105 7686",
  github: "https://github.com/nakelabs",
  githubUsername: "nakelabs",
  linkedin: "https://linkedin.com/in/ekanakpan",
  linkedinUsername: "ekanakpan",
  status: "Available for roles & contracts",
  summary:
    "Software engineer specializing in React, Next.js, and Python/FastAPI, with experience shipping production-grade, security-conscious applications across health-tech, sustainability, digital privacy, and B2B sales platforms. Currently co-founding and leading frontend engineering for a B2B sales automation startup, building on a 12-month internship delivering client websites end to end.",
};

export const whatIBuild = [
  {
    number: "01",
    title: "Software & Web Systems",
    description:
      "Architecting modular, responsive React & Next.js web applications paired with high-performance Python/FastAPI backends, optimized state management, and enterprise-grade design systems.",
    stack: ["React", "Next.js", "FastAPI", "TypeScript"],
  },
  {
    number: "02",
    title: "Security & Cryptography",
    description:
      "Implementing zero-knowledge privacy protocols, AES-256 cryptographic storage, secure authentication flows, and continuous vulnerability management (CompTIA Security+ in progress).",
    stack: ["AES-256", "Zero-Knowledge", "OAuth2 / JWT", "Security+"],
  },
  {
    number: "03",
    title: "Cloud & Serverless Systems",
    description:
      "Deploying scalable cloud microservices on AWS (Lambda, DynamoDB, API Gateway, Amplify) designed for low-latency routing, high data throughput, and fault tolerance.",
    stack: ["AWS Lambda", "DynamoDB", "API Gateway", "Amplify"],
  },
  {
    number: "04",
    title: "AI Integration & Automation",
    description:
      "Integrating state-of-the-art AI endpoints into frictionless SaaS user workflows to transform complex multi-hour manual processes into 30-second automated experiences.",
    stack: ["LLM Workflows", "SIWES Automation", "FastAPI AI", "Prompt Ops"],
  },
];

export const projects = [
  {
    id: "log-ai",
    number: "01",
    category: "AI SaaS & Workflow Automation",
    title: "Log AI",
    tagline: "Active AI SaaS platform automating academic internship documentation for 200+ users.",
    url: "https://logai.online",
    urlDisplay: "logai.online",
    github: "https://github.com/nakelabs",
    image: "/images/log.png",
    role: "Creator & Lead Developer",
    period: "2025 - Present",
    status: "Live in Production",
    metrics: "200+ Active Users • 10x Faster Log Generation • 99.8% Uptime",
    overview:
      "Built and deployed an active AI-powered SaaS platform supporting 200+ university students across Nigeria, automating academic internship documentation including SIWES daily log entries, technical reports, and presentation slide outlines.",
    challenge:
      "Nigerian university students completing required 6-month industrial attachments (SIWES) spend hundreds of hours manually compiling repetitive daily technical logs and comprehensive defense reports, often facing formatting errors and rejection.",
    solution:
      "Engineered an intuitive, responsive React web interface connected to FastAPI backend streaming endpoints and customized AI generation prompts that synthesize daily activities into standardized, industry-grade technical logs in seconds.",
    stack: ["React", "FastAPI", "Python", "Tailwind CSS", "RESTful API", "Prompt Engineering"],
    features: [
      "Automated daily SIWES logbook entry generation tailored to field of study",
      "Comprehensive technical report draft builder with academic citation structure",
      "Instant presentation slide outline generator for internship defenses",
      "Clean export options for PDF, Word, and print-ready formats",
      "Authentication and persistent encrypted log storage for 200+ active users",
    ],
    accentColor: "#E08226",
    mockupType: "logai",
    caseStudy: {
      headerCategory: "AI SAAS, PROMPT PIPELINES & ACADEMIC DOCUMENTATION",
      headline: "An automated documentation engine for university students completing industrial attachments, technical defenses, and academic presentations.",
      role: "Creator & Lead Developer",
      stack: "React  /  FastAPI  /  Python  /  Tailwind CSS",
      problem: {
        title: "The problem",
        content: "Nigerian university students completing required 6-month industrial attachments (SIWES) spend hundreds of hours manually compiling repetitive daily technical logs and comprehensive defense reports. Fragmented manual note-taking makes validation slow, technical depth inconsistent, and institutional defense submissions prone to supervisor rejection.",
      },
      systemModel: {
        title: "A connected operational flow",
        caption: "Raw notes flow from students into the prompt extraction engine, where FastAPI streaming synthesizes standardized daily logs and technical reports saved into the secure encrypted cloud vault.",
        diagramType: "logai",
      },
      approach: {
        title: "Coordinating documentation across disciplines",
        content: "Log AI unifies daily technical tracking, supervisor review readiness, slide deck generation, and PDF export into a single responsive workspace. The interface allows students to convert rough bulleted daily tasks into defense-ready technical summaries without exposing complex prompt parameters.",
      },
      architecture: {
        title: "FastAPI backend with an AI layer",
        paragraph1: "Engineered the backend architecture around asynchronous FastAPI streaming endpoints to generate natural, curriculum-compliant daily entries. State management in React ensures instant client previewing, fast feedback loops, and offline-tolerant drafting.",
        paragraph2: "This design couples the engineering rigor of structured academic rubrics with the speed of modern generative models, ensuring that logs, technical defense slides, and supervisor reports can be understood from a common operational source of truth.",
      },
      decisions: {
        title: "Make operational state inspectable",
        content: "FastAPI routes validate student notes against pre-tuned technical taxonomy models before invoking generation. The platform narrative emphasizes reproducible, verifiable documentation rather than unvetted generation, ensuring defense readiness.",
      },
      outcome: {
        title: "What the system enables",
        content: "Enabled a shared operational workflow for over 200 active university students across Nigeria, reducing log preparation time from hours to seconds while maintaining 99.8% uptime and defense acceptance.",
      },
    },
  },
  {
    id: "salesfunnel",
    number: "02",
    category: "B2B Sales Automation & CRM",
    title: "Salesfunnel",
    tagline: "B2B sales automation platform streamlining lead pipelines, CRM sync, and real-time analytics.",
    url: "https://www.salesfunnel.africa/",
    urlDisplay: "salesfunnel.africa",
    github: "https://github.com/nakelabs",
    image: "/images/sales.png",
    role: "Core Engineer / Co-Founder",
    period: "February 2026 - Present",
    status: "Active Startup",
    metrics: "Modular React Frontend • Real-Time Analytics • High-Performance CRM",
    overview:
      "Co-founded a B2B sales automation startup and lead frontend engineering, architecting a modular, mobile-first React frontend with high-performance state management to streamline lead management and CRM integration.",
    challenge:
      "B2B sales teams in fast-paced markets struggle with fragmented lead sources, manual synchronization delays, and poor mobile accessibility, leading to lost conversion opportunities and stalled deal velocity.",
    solution:
      "Architected a modular, mobile-first React frontend with high-performance state management, paired with FastAPI backend endpoints for authentication, complex data relationships, and real-time business analytics.",
    stack: ["React", "FastAPI", "Python", "CRM Architecture", "PostgreSQL", "RESTful API"],
    features: [
      "Modular mobile-first React dashboard for real-time lead tracking",
      "FastAPI authentication & complex relational data endpoints",
      "Automated CRM pipeline sync and contact enrichment",
      "Real-time revenue metrics & performance analytics",
      "Enterprise security protocols for multi-tenant data isolation",
    ],
    accentColor: "#E08226",
    mockupType: "salesfunnel",
    caseStudy: {
      headerCategory: "B2B SALES AUTOMATION, CRM PIPELINES & FASTAPI ANALYTICS",
      headline: "A connected operational platform for lead qualification, CRM synchronization, pipeline analytics, and executive coordination.",
      role: "Core Engineer / Co-Founder",
      stack: "React  /  FastAPI  /  Python  /  PostgreSQL",
      problem: {
        title: "The problem",
        content: "B2B sales operations depend on sales development representatives, account executives, CRM administrators, and leadership working from the same source of truth. Fragmented tools make lead validation slow, permissions inconsistent, and operational pipeline changes difficult to forecast.",
      },
      systemModel: {
        title: "A connected operational flow",
        caption: "Inbound leads flow from prospect capture channels into the mobile-first React client, validated by FastAPI endpoints, and synchronized with PostgreSQL relational models for instant CRM visibility.",
        diagramType: "salesfunnel",
      },
      approach: {
        title: "Coordinating pipeline velocity across roles",
        content: "Salesfunnel brings prospecting, pipeline management, CRM enrichment, and performance analytics into one operational system. The modular architecture represents complex deal stages and permissions without exposing sensitive backend internals.",
      },
      architecture: {
        title: "Modular frontend architecture with FastAPI services",
        paragraph1: "Architected a modular, mobile-first React frontend with high-performance state management to handle rapid pipeline edits, contact updates, and filtering across thousands of active prospects.",
        paragraph2: "Built and integrated FastAPI backend endpoints for authentication, complex relational queries, and sub-second business analytics, keeping frontend state seamlessly synchronized with database records.",
      },
      decisions: {
        title: "Make operational state inspectable",
        content: "FastAPI background workers process deal changes and pipeline shifts into real-time metrics, providing instant conversion rates, stage velocity, and team performance indicators on demand.",
      },
      outcome: {
        title: "What the system enables",
        content: "Enabled a shared operational workflow for sales development teams and revenue executives, ensuring deal velocity remains predictable and events fully auditable.",
      },
    },
  },
  {
    id: "nigeria-celebrates",
    number: "03",
    category: "Real-Time Social Platform",
    title: "Nigeria Celebrates",
    tagline: "Real-time interactive social platform for live talent and national cultural trivia.",
    url: "https://www.nigeriacelebrates.com/",
    urlDisplay: "nigeriacelebrates.com",
    github: "https://github.com/nakelabs",
    image: "/images/ngd.png",
    role: "Frontend & Concurrency Engineer",
    period: "Nigeria at 66 Hackathon",
    status: "1st Place National Winner",
    metrics: "1st Place National Champions • Real-Time WebSockets • High Concurrency",
    overview:
      "Co-developed a real-time social platform for live talent and trivia content, building a responsive React and TypeScript frontend to support live content feeds and high-volume user engagement during nationwide events.",
    challenge:
      "Handling thousands of concurrent live user inputs, synchronized trivia rounds, and live voting without latency spikes or state desynchronization.",
    solution:
      "Designed an optimized React & TypeScript client architecture with WebSocket integration and state throttling, backed by FastAPI handling high-concurrency event broadcasts.",
    stack: ["React", "TypeScript", "FastAPI", "WebSockets", "High Concurrency"],
    features: [
      "Synchronized real-time trivia engine with sub-100ms response evaluation",
      "Live talent submission and community upvoting feed",
      "Interactive leaderboard updated dynamically across thousands of active sessions",
      "Awarded 1st Place National Champion by DE Global Ambassadors",
    ],
    accentColor: "#E08226",
    mockupType: "nigeria",
    caseStudy: {
      headerCategory: "REAL-TIME WEBSOCKETS, TALENT BROADCAST & HIGH CONCURRENCY",
      headline: "A national real-time platform engineered for synchronized cultural trivia, live talent showcases, and concurrent community voting.",
      role: "Frontend & Concurrency Engineer",
      stack: "React  /  TypeScript  /  FastAPI  /  WebSockets",
      problem: {
        title: "The problem",
        content: "National live interactive broadcasts depend on thousands of concurrent audience members, live judges, content moderators, and event hosts working from the same synchronized state. Fragmented architectures make response validation slow, state sync inconsistent, and real-time scores difficult to verify.",
      },
      systemModel: {
        title: "A connected operational flow",
        caption: "Live audience participants connect via WebSocket pools to FastAPI event broadcast workers, maintaining sub-100ms question delivery, live answer ingestion, and synchronized community leaderboards.",
        diagramType: "nigeria",
      },
      approach: {
        title: "Coordinating participation across national audiences",
        content: "Nigeria Celebrates unifies live talent video feeds, timed cultural trivia rounds, audience voting, and real-time state broadcasts into a single zero-lag interface, enabling thousands of active sessions without latency spikes.",
      },
      architecture: {
        title: "Concurrency engineering with a real-time layer",
        paragraph1: "Built an optimized React and TypeScript client architecture with state throttling and optimistic updates, keeping user interactions silky smooth during nationwide live voting rounds.",
        paragraph2: "Engineered FastAPI backend workers to handle high user concurrency, evaluate answers with server-authoritative timestamps, and broadcast live rankings via low-latency WebSockets.",
      },
      decisions: {
        title: "Make operational state inspectable",
        content: "FastAPI WebSocket brokers broadcast event updates in compact binary/JSON payloads, ensuring that score calculations and user positions remain tamper-resistant and synchronized across sessions.",
      },
      outcome: {
        title: "What the system enables",
        content: "Won 1st Place National Champions at the Nigeria at 66 Hackathon, delivering seamless sub-100ms participation across thousands of active sessions during nationwide events.",
      },
    },
  },
];

export const technicalToolkit = [
  {
    category: "Languages & Frameworks",
    tag: "CORE",
    skills: [
      { name: "JavaScript", level: "Advanced" },
      { name: "TypeScript", level: "Proficient" },
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Proficient" },
      { name: "React Native", level: "Intermediate" },
      { name: "Python", level: "Advanced" },
      { name: "Java", level: "Intermediate" },
    ],
  },
  {
    category: "Backend & Architecture",
    tag: "APIS & LOGIC",
    skills: [
      { name: "FastAPI", level: "Advanced" },
      { name: "Node.js", level: "Proficient" },
      { name: "Spring Boot", level: "Intermediate" },
      { name: "RESTful API Design", level: "Advanced" },
      { name: "Auth & OAuth2 / JWT", level: "Advanced" },
      { name: "State Management", level: "Advanced" },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    tag: "DEPLOYMENT",
    skills: [
      { name: "AWS Lambda", level: "Serverless" },
      { name: "AWS DynamoDB", level: "NoSQL" },
      { name: "AWS Amplify", level: "Cloud / Web" },
      { name: "AWS API Gateway", level: "Routing" },
      { name: "Git / GitHub", level: "Advanced" },
      { name: "Linux / Shell", level: "Proficient" },
      { name: "Expo", level: "Mobile" },
    ],
  },
  {
    category: "Security & Engineering Tools",
    tag: "PROTOCOLS & UX",
    skills: [
      { name: "Secure Auth Design", level: "Critical" },
      { name: "AES-256 Encryption", level: "Cryptographic" },
      { name: "Zero-Knowledge Protocols", level: "Privacy" },
      { name: "CompTIA Security+", level: "In Progress" },
      { name: "VS Code & Cursor", level: "Primary IDEs" },
      { name: "Figma", level: "UI/UX & Prototyping" },
    ],
  },
];

export const workExperience = [
  {
    company: "Salesfunnel",
    type: "Startup",
    role: "Core Engineer / Co-Founder",
    period: "February 2026 - Present",
    contractType: "Contract / Co-Founder",
    location: "Lagos, Nigeria (Remote)",
    description:
      "Co-founded a B2B sales automation startup and lead frontend engineering, architecting high-performance web systems and secure data pipelines.",
    highlights: [
      "**Co-founded a B2B sales automation startup** and lead frontend engineering, architecting a modular, mobile-first React frontend with state management that streamlined lead workflows and CRM integration.",
      "Engineered **FastAPI backend endpoints** for authentication, relational data models, and real-time analytics with **sub-100ms response times**.",
      "Defined the **security architecture & OAuth2 protocols** protecting customer CRM data during early market rollout and initial client onboarding.",
    ],
    tech: ["React", "FastAPI", "Python", "CRM Architecture", "Security Protocols"],
  },
  {
    company: "Belsoft Systems",
    type: "Software Agency",
    role: "Frontend Developer Intern",
    period: "January 2025 - January 2026",
    contractType: "12-Month Internship",
    location: "Abuja, Nigeria",
    description:
      "Delivered production client websites end-to-end under senior-led code review, optimizing React performance and implementing security standards.",
    highlights: [
      "Independently architected and deployed **2 production client websites end-to-end**, leading technical execution from initial wireframing to live deployment under senior code review.",
      "Optimized React component rendering and asset delivery to achieve **95+ Google Lighthouse scores** and rapid time-to-interactive across client platforms.",
      "Translated complex UI/UX designs into production-ready code while enforcing **strict frontend security standards** and building internal tools for enterprise workflows.",
    ],
    tech: ["React", "JavaScript", "UI/UX to Code", "Client Deployment", "Frontend Security"],
  },
];

export const awardsAndAccomplishments = [
  {
    title: "1st Place National Champions",
    event: "Nigeria at 66 Hackathon",
    organizer: "DE Global Ambassadors",
    year: "2026",
    role: "Lead Frontend & Concurrency Engineer",
    summary:
      "Won 1st Place nationally for building 'Nigeria Celebrates', a real-time live talent and cultural trivia platform with FastAPI and WebSockets.",
    badge: "National 1st Place",
  },
  {
    title: "2nd Place Winner (100+ Teams)",
    event: "Code for Privacy Hackathon",
    organizer: "ISACA (Information Systems Audit and Control Association)",
    year: "2025",
    role: "Frontend & Cryptography Lead",
    summary:
      "Ranked 2nd out of 100+ national competing teams for building 'Data Ghost', a zero-knowledge AES-256 encrypted digital asset inheritance system.",
    badge: "Top 2% Nationwide",
  },
  {
    title: "2nd Place International Winner",
    event: "Global Climate Action Challenge",
    organizer: "World Trade Organization (Presented by Dr. Ngozi Okonjo-Iweala)",
    year: "2024",
    role: "Co-Engineer",
    summary:
      "Co-engineered a Biomass Gasification Burner for sustainable energy. Award personally presented by Dr. Ngozi Okonjo-Iweala, Director-General of the WTO.",
    badge: "International Award",
  },
  {
    title: "Top 5 Finisher",
    event: "AI Infrastructure Hackathon",
    organizer: "National AI & Cloud Initiative",
    year: "2025",
    role: "Serverless & Systems Engineer",
    summary:
      "Built 'Campus EV' in a high-intensity 12-hour sprint using AWS Lambda, DynamoDB, API Gateway, and React, placing in the top 5.",
    badge: "Top 5 Finisher",
  },
];

export const education = {
  institution: "African University of Science and Technology (AUST)",
  location: "Abuja, Nigeria",
  degree: "Bachelor of Science in Computer Science",
  period: "Expected October 2028",
  details: [
    "Member, AUST Inspire (University Entrepreneurship Department)",
    "Represented the university in national technology, software engineering, and security hackathons",
    "Focus on Distributed Systems, Cryptography, and Modern Software Engineering Architecture",
  ],
};

export const certifications = [
  {
    name: "CompTIA Security+",
    status: "In Progress (Completing coursework)",
    topics: "Network security, threat & vulnerability management, secure software development, cryptography, and hosting infrastructure.",
  },
];

export const interests = [
  "Photography & Visual Composition",
  "UI/UX Design & Typography",
  "Chess (Strategy & Tactical Analysis)",
  "Cybersecurity & Threat Research",
];
