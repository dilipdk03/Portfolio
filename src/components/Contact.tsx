"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { site } from "@/lib/content";
import EmailAction from "./EmailAction";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "Phone", value: site.phone, href: `tel:${site.phoneHref}`, icon: Phone },
  { label: "Based in", value: site.location, href: null, icon: MapPin },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border-subtle bg-background px-6 py-32 text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-accent"
        >
          05 — Contact
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient mt-6 text-5xl font-bold tracking-tighter md:text-7xl"
        >
          Let&apos;s build something.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl text-lg text-muted"
        >
          I am open to backend, full-stack, and AI engineering roles — and always happy to talk
          shop about Spring Boot, React, or agents.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          <EmailAction
            label="Say hello"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-black transition-transform duration-300 hover:scale-[1.03]"
            icon={
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            }
          />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-7 py-3.5 text-gray-200 transition-colors hover:border-white/25 hover:text-white"
          >
            <GitHubIcon size={17} />
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-7 py-3.5 text-gray-200 transition-colors hover:border-white/25 hover:text-white"
          >
            <LinkedInIcon size={17} />
            LinkedIn
          </a>
        </motion.div>

        <dl className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border-subtle bg-white/[0.06] sm:grid-cols-3">
          {channels.map(({ label, value, href, icon: Icon }) => (
            <div key={label} className="bg-background/80 p-6 text-left">
              <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <Icon size={13} />
                {label}
              </dt>
              <dd className="mt-3 break-words text-sm text-gray-200">
                {href ? (
                  <a href={href} className="transition-colors hover:text-accent">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
