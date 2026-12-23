import { Hero } from "@/components/Hero";
import { About, Education, Experience, Projects, Skills, Writing } from "@/components/Sections";
import { Contact } from "@/components/Contact";
import { profile } from "@/data/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  worksFor: { "@type": "Organization", name: "Vehere Technologies" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "National Institute of Technology, Rourkela" },
  sameAs: [profile.socials.github, profile.socials.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Writing />
      <Education />
      <Contact />
    </>
  );
}
