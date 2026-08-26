"use client";

import { motion } from "framer-motion";
import { Boxes, BrainCircuit, LayoutTemplate, Server } from "lucide-react";
import { marqueeItems, skillGroups } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const icons = {
  Backend: Server,
  Frontend: LayoutTemplate,
  "AI & Data": BrainCircuit,
  Platform: Boxes,
} as const;

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-background px-6 py-32 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          index="03 — Stack"
          title="Tools I reach for"
          subtitle="The technologies I use to take an idea from schema to screen."
          align="center"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.title as keyof typeof icons];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="h-full p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-white/5 text-indigo-300">
                      <Icon size={18} />
                    </span>
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border-subtle bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition-colors duration-200 hover:border-indigo-400/40 hover:text-white"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Infinite tech marquee */}
      <div
        aria-hidden
        className="relative mt-20 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="whitespace-nowrap font-mono text-sm uppercase tracking-[0.25em] text-white/25"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
