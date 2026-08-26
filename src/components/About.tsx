"use client";

import { motion } from "framer-motion";
import { Layers, Sparkles, Workflow } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";

const pillars = [
  {
    icon: Workflow,
    title: "Backends that hold up",
    body: "Spring Boot services with clean boundaries, real auth, and APIs that are pleasant to consume.",
  },
  {
    icon: Layers,
    title: "Interfaces people enjoy",
    body: "React and TypeScript front ends where the motion, spacing, and states are all deliberate.",
  },
  {
    icon: Sparkles,
    title: "AI where it earns its place",
    body: "LLMs, RAG, and agents applied to the parts of a product that genuinely get better with them.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-background px-6 py-32 text-white">
      <div aria-hidden className="grid-bg absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-accent"
        >
          01 — About
        </motion.span>

        <ScrollReveal
          text="I build robust backends and dynamic frontends, bridging scalable architecture with the kind of user experience that makes the architecture worth it."
          className="mt-10 text-[clamp(1.6rem,4.6vw,3.1rem)] font-semibold leading-[1.2] tracking-tight"
        />

        <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="h-full p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-white/5 text-indigo-300">
                  <pillar.icon size={18} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{pillar.body}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
