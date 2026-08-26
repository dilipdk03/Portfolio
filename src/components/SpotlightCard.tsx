"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Glass card with a radial highlight that tracks the pointer. Purely
 * decorative — the highlight is driven by motion values, not state.
 */
export default function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const opacity = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(99,102,241,0.18), transparent 70%)`;

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
        opacity.set(1);
      }}
      onMouseLeave={() => opacity.set(0)}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-border-subtle bg-surface backdrop-blur-xl transition-colors duration-300 hover:border-white/20",
        className
      )}
    >
      <motion.div
        aria-hidden
        style={{ background, opacity }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
