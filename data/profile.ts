// Single source of truth for all site copy. Edit this file to update the portfolio.

export const profile = {
  name: "Vikash Raj",
  role: "AI/ML Engineer",
  focus: "Network Security · AI Agents · RAG",
  location: "Kolkata, India",
  tagline:
    "I build ML systems that detect threats in live network traffic  — and the AI agents that explain them.",
  email: "vikashraj92464@gmail.com",
  // Phone number intentionally not published on the public site.
  siteUrl: "https://vikashraj.vercel.app",
  resume: "/Vikash_Raj_Resume.pdf",
  socials: {
    github: "https://github.com/vikashrajnitr",
    linkedin: "https://www.linkedin.com/in/vikash-raj-81931823b/",
  },
  openToWork: true,
};

export const terminalLines = [
  "$ whoami",
  "vikash — ai/ml engineer @ r&d",
  "$ cat focus.txt",
  "anomaly detection · tls fingerprinting · llm agents · rag",
];

export const metrics = [
  { value: "10+ Gbps", label: "live network telemetry processed" },
  { value: "−20%", label: "false positives vs. rule-based" },
  { value: "0.97 F1", label: "JA4 bot detection (AUC 0.998)" },
  { value: "1.5+ yrs", label: "shipping ML & backend systems" },
];

export const about = {
  paragraphs: [
    "I'm an AI/ML engineer on the R&D team at Vehere, where I work at the intersection of machine learning and network security. My day-to-day is turning raw, high-volume network metadata into signals that catch attackers — and building the agents and RAG tools that make those signals useful to analysts.",
    "I care about ML that survives production: features grounded in domain knowledge, evaluation that reflects reality, and monitoring for when data drifts. I'm comfortable taking an ambiguous problem, scoping it, and shipping a usable version in days.",
    "Before ML, I built distributed backend services in Java/Spring Boot — so I can take a model all the way to a working, integrated feature.",
  ],
  currently: [
    "Building AI agents + RAG apps that automate network-pattern analysis",
    "Unsupervised detection of internal reconnaissance on live traffic",
    "Mapping detections to MITRE ATT&CK for structured threat context",
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  team?: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "Vehere Technologies Pvt Ltd",
    role: "Associate Software Engineer — AI/ML",
    period: "Sept 2025 — Present",
    location: "Kolkata, West Bengal",
    team: "R&D Team",
    points: [
      "Building AI agents and RAG-based applications that automate network-pattern analysis, replacing manual review with ML-driven detection on live network metadata at 10+ Gbps.",
      "Designed an unsupervised ML pipeline (Python, Scikit-learn) that learns network behavioral patterns to flag internal reconnaissance activity, cutting manual threat-hunting effort.",
      "Engineered 15+ host-level behavioral features — IP/port spread, failed connections, timing patterns, TLS fingerprints — from raw telemetry to separate benign from malicious behavior.",
      "Mapped model-detected anomalies to MITRE ATT&CK discovery techniques, giving agents structured threat context and reducing false positives by 20% over rule-based systems.",
    ],
    tags: ["Python", "Scikit-learn", "LangGraph", "RAG", "MITRE ATT&CK", "JA3/JA4"],
  },
  {
    company: "Gap IT Services India Pvt ltd",
    role: "Software Engineer Intern",
    period: "Jan 2025 — Jul 2025",
    location: "Hyderabad, Telangana",
    points: [
      "Contributed to a microservices-based Order Management System across 5+ distributed services, improving processing speed by 20% and supporting 10,000+ daily transactions.",
      "Implemented Quartz Scheduler for automated retries and background jobs, reducing failed order processing and enabling real-time cancellation email notifications.",
    ],
    tags: ["Java", "Spring Boot", "REST APIs", "Microservices", "Quartz"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI/ML & Agents",
    items: [
      "PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "CatBoost", "PySpark",
      "Transformers", "HuggingFace", "LangChain", "LangGraph", "RAG", "Vector DB",
      "LLMs", "Agentic AI", "MCP", "NLP", "Graph DB", "MLOps", "NL-to-Query DSL",
    ],
  },
  {
    group: "Cybersecurity",
    items: [
      "Network Traffic Analysis", "MITRE ATT&CK", "TLS Fingerprinting (JA3/JA4)",
      "Behavioral Analysis", "Wireshark", "Nmap",
    ],
  },
  {
    group: "Backend & APIs",
    items: ["Spring Boot", "REST APIs", "Microservices", "Node.js", "Express.js", "Quartz Scheduler", "Postman"],
  },
  {
    group: "Languages",
    items: ["Python", "Java", "JavaScript", "SQL", "C", "C++", "Bash"],
  },
  {
    group: "DevOps & Cloud",
    items: ["Docker", "Git", "GitHub Actions", "CI/CD", "AWS", "Linux"],
  },
];

export const education = {
  school: "National Institute of Technology, Rourkela",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2021 — 2025",
  cgpa: "7.41 / 10",
  showCgpa: true,
  highlights: ["JEE Main AIR 3278"],
  coursework: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Computer Networks", "OOP"],
};
