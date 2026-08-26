"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  index,
  title,
  subtitle,
  align = "left",
}: {
  index: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-16", align === "center" && "text-center")}
    >
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{index}</span>
      <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-xl text-lg text-muted">{subtitle}</p>}
      <div
        className={cn(
          "mt-8 h-px w-full bg-gradient-to-r from-white/20 to-transparent",
          align === "center" && "mx-auto max-w-md from-transparent via-white/20 to-transparent"
        )}
      />
    </motion.div>
  );
}
