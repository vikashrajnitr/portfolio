import type { MDXContent } from "mdx/types";

type Loader = () => Promise<{ default: MDXContent }>;

// Maps each slug in lib/content.ts to its MDX body.
export const projectBodies: Record<string, Loader> = {
  "recon-detection": () => import("@/content/projects/recon-detection.mdx"),
  "ja4-bot-detection": () => import("@/content/projects/ja4-bot-detection.mdx"),
  "rag-chatbot": () => import("@/content/projects/rag-chatbot.mdx"),
};

export const postBodies: Record<string, Loader> = {
  "ja4-tls-fingerprinting-bots": () => import("@/content/blog/ja4-tls-fingerprinting-bots.mdx"),
};
