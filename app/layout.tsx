import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const description =
  "Vikash Raj, AI/ML Engineer building ML-driven threat detection on 10+ Gbps network telemetry, AI agents and RAG applications. NIT Rourkela CSE.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} | AI/ML Engineer`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Vikash Raj", "AI/ML Engineer", "Machine Learning", "Network Security", "Anomaly Detection",
    "RAG", "LLM Agents", "LangChain", "JA4", "MITRE ATT&CK", "NIT Rourkela",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title: `${profile.name} | AI/ML Engineer`,
    description,
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | AI/ML Engineer`, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#07090d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <Reveal />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
