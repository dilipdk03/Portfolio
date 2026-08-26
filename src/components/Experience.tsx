"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experiences } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative overflow-hidden bg-background px-6 py-32 text-white"
    >
      <div aria-hidden className="grid-bg absolute inset-0" />

      <div className="relative mx-auto max-w-4xl">
        <SectionHeading
          index="02 — Journey"
          title="Experience & Education"
          subtitle="Where I have been building and learning."
          align="center"
        />

        <div className="relative pl-10 md:pl-0">
          {/* Track */}
          <div className="absolute bottom-0 left-[3px] top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          {/* Progress */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[3px] top-0 w-px origin-top bg-gradient-to-b from-indigo-400 to-violet-500 shadow-[0_0_16px_rgba(99,102,241,0.9)] md:left-1/2 md:-translate-x-1/2"
          />

          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            const Icon = exp.kind === "education" ? GraduationCap : Briefcase;

            return (
              <div
                key={exp.title}
                className="relative mb-20 flex w-full flex-col items-center justify-center last:mb-0 md:mb-28 md:flex-row"
              >
                {/* Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="absolute -left-[9px] top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-400/60 bg-background shadow-[0_0_14px_rgba(99,102,241,0.6)] md:left-1/2 md:top-8 md:-translate-x-1/2"
                >
                  <Icon size={11} className="text-indigo-300" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full md:w-[46%] ${
                    isEven ? "md:mr-auto md:pr-12 md:text-right" : "md:ml-auto md:pl-12 md:text-left"
                  }`}
                >
                  <SpotlightCard className="p-7">
                    <span className="font-mono text-xs tracking-wider text-indigo-300">
                      {exp.date}
                    </span>
                    <h3 className="mt-3 text-2xl font-semibold">{exp.title}</h3>
                    <h4 className="mt-1 text-base text-gray-300">{exp.company}</h4>
                    <p className="mt-4 leading-relaxed text-muted">{exp.description}</p>

                    <ul
                      className={`mt-5 space-y-2 text-sm text-gray-400 ${
                        isEven ? "md:text-right" : ""
                      }`}
                    >
                      {exp.highlights.map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-2 ${
                            isEven ? "md:flex-row-reverse md:text-right" : ""
                          }`}
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
