// Registry of long-form content. Each entry's body lives in an .mdx file under /content.
// To add a project or post: create the .mdx file, then add an entry here.

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  result: string;
  tags: string[];
  kind: "Work" | "Project";
  github?: string;
  demo?: string;
  featured: boolean;
};

export type PostMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  readingTime: string;
  tags: string[];
};

export const projects: ProjectMeta[] = [
  {
    slug: "recon-detection",
    title: "Unsupervised Internal-Recon Detection",
    summary:
      "An ML pipeline that learns normal host behavior from live network metadata and flags internal reconnaissance — mapped to MITRE ATT&CK.",
    problem: "Analysts manually hunted for internal scanning in 10+ Gbps of traffic; rules were noisy.",
    result: "−20% false positives vs. rule-based detection; structured ATT&CK context for AI agents.",
    tags: ["Python", "Scikit-learn", "Feature Engineering", "MITRE ATT&CK", "Anomaly Detection"],
    kind: "Work",
    featured: true,
  },
  {
    slug: "ja4-bot-detection",
    title: "When Handshakes Tell the Truth — TLS Bot Detection",
    summary:
      "Bot/threat classification from JA4 TLS handshake fingerprints, implemented from the research paper with gradient-boosted models.",
    problem: "Detect automated clients from the TLS handshake alone — before any payload is seen.",
    result: "F1 ≈ 0.97, AUC ≈ 0.998 with XGBoost & CatBoost on JA4-derived features.",
    tags: ["Python", "XGBoost", "CatBoost", "JA4", "TLS"],
    kind: "Project",
    github: "https://github.com/Vikashbaba123",
    featured: true,
  },
  {
    slug: "rag-chatbot",
    title: "RAG-Based QnA Chatbot",
    summary:
      "A retrieval-augmented chatbot that answers natural-language questions over a knowledge base/codebase with grounded, source-backed answers.",
    problem: "LLMs hallucinate on private knowledge they were never trained on.",
    result: "Grounded answers from a tuned chunking + embedding pipeline, fewer irrelevant responses.",
    tags: ["Python", "LangChain", "Vector DB", "LLMs", "RAG"],
    kind: "Project",
    github: "https://github.com/Vikashbaba123",
    featured: true,
  },
];

export const posts: PostMeta[] = [
  {
    slug: "ja4-tls-fingerprinting-bots",
    title: "What a TLS Handshake Reveals About Bots: A Practical Intro to JA4",
    summary:
      "How a few hundred bytes of ClientHello can separate browsers from bots, what JA4 actually encodes, and lessons from training classifiers on it.",
    date: "2026-12-20",
    readingTime: "6 min read",
    tags: ["TLS", "JA4", "ML", "Security"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Formats YYYY-MM-DD without constructing Date objects (keeps prerendering deterministic).
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
