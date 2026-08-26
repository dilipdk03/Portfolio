"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site, stats } from "@/lib/content";
import { scrollToId } from "@/lib/smooth-scroll";
import DotField from "./DotField";
import RotatingWord from "./RotatingWord";
import EmailAction from "./EmailAction";

const ROTATING = ["resilient backends.", "fast interfaces.", "AI agents.", "things that ship."];

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-28"
    >
      {/* Layer 1 — aurora */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-a absolute -left-1/4 top-[-20%] h-[70vh] w-[70vw] rounded-full bg-indigo-600/25 blur-[120px]" />
        <div className="aurora-b absolute -right-1/4 bottom-[-25%] h-[65vh] w-[65vw] rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="absolute left-1/2 top-1/2 h-[45vh] w-[45vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/10 blur-[140px]" />
      </div>

      {/* Layer 2 — interactive dot field */}
      <DotField className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_25%,transparent_78%)]" />

      {/* Layer 3 — vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,6,10,0.85)_100%)]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.span
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted backdrop-blur-md"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Available for new work
        </motion.span>

        <motion.h1
          custom={1}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-8 text-[clamp(2.75rem,9vw,7rem)] font-bold leading-[0.95] tracking-tighter text-white"
        >
          {site.name}
        </motion.h1>

        <motion.div
          custom={2}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-6 flex flex-wrap items-baseline justify-center gap-x-3 text-[clamp(1.25rem,3.4vw,2.25rem)] font-light tracking-tight text-gray-300"
        >
          <span>I build</span>
          <RotatingWord words={ROTATING} className="font-medium" />
        </motion.div>

        <motion.p
          custom={3}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-xl text-base text-muted md:text-lg"
        >
          {site.role} — working across Spring Boot services, React interfaces, and the
          LLM tooling that ties them together.
        </motion.p>

        <motion.div
          custom={4}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => scrollToId("#work")}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-black transition-transform duration-300 hover:scale-[1.03]"
          >
            View my work
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
          <EmailAction
            label="Get in touch"
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white/5 px-7 py-3.5 text-gray-200 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white"
          />
        </motion.div>

        {/* Stats rail */}
        <motion.dl
          custom={5}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border-subtle bg-white/[0.06]"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background/70 px-4 py-5 backdrop-blur-md">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-2xl font-semibold text-white md:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-[10px] uppercase leading-tight tracking-[0.15em] text-muted md:text-[11px]">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollToId("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-white"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.button>
    </section>
  );
}
