"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Projects() {
  return (
    <section id="work" className="relative overflow-hidden bg-background px-6 py-32 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          index="04 — Work"
          title="Featured projects"
          subtitle="A selection of things I have designed, built, and shipped."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(project.featured ? "md:col-span-3" : "md:col-span-6")}
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-semibold leading-snug">{project.title}</h3>
                    <span className="mt-1 shrink-0 font-mono text-xs text-muted">{project.year}</span>
                  </div>

                  <p className="mt-3 text-gray-300">{project.blurb}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.detail}</p>
                </div>

                <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border-subtle bg-white/5 px-3 py-1 text-xs font-medium text-gray-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} source on GitHub`}
                      className="rounded-full border border-border-subtle p-2.5 text-gray-400 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <GitHubIcon size={16} />
                    </a>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group/link inline-flex items-center gap-1.5 rounded-full border border-border-subtle px-4 py-2.5 text-sm text-gray-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      View
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
