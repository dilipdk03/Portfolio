import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { site, skillGroups } from "@/lib/content";

// Structured data so search engines read this as a person, not just a page.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  telephone: site.phoneHref,
  jobTitle: "Systems Engineer",
  worksFor: { "@type": "Organization", name: "Infosys" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SRM Institute of Science and Technology",
  },
  address: { "@type": "PostalAddress", addressLocality: site.location },
  sameAs: [site.github, site.linkedin],
  knowsAbout: skillGroups.flatMap((group) => group.items),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Content is a local constant, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <main id="content" className="bg-background text-foreground selection:bg-indigo-500/30">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
