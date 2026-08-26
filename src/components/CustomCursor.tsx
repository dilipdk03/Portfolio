"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Pointer-following cursor. Position lives in motion values, so moving the
 * mouse never triggers a React render.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const dotX = useSpring(x, { stiffness: 900, damping: 45, mass: 0.3 });
  const dotY = useSpring(y, { stiffness: 900, damping: 45, mass: 0.3 });
  const haloX = useSpring(x, { stiffness: 60, damping: 20, mass: 1 });
  const haloY = useSpring(y, { stiffness: 60, damping: 20, mass: 1 });

  // Only devices with a real pointer, and only when motion is welcome.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      setHovering(
        Boolean(target?.closest("a, button, [role='button'], input, textarea, [data-cursor='hover']"))
      );
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden>
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[6px] -mt-[6px]"
      >
        <motion.div
          animate={{
            scale: hovering ? 2.6 : 1,
            opacity: visible ? 1 : 0,
            backgroundColor: hovering ? "rgb(255 255 255)" : "rgb(99 102 241)",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="h-3 w-3 rounded-full mix-blend-difference"
        />
      </motion.div>

      <motion.div
        style={{ x: haloX, y: haloY }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] -ml-[72px] -mt-[72px]"
      >
        <motion.div
          animate={{ scale: hovering ? 1.4 : 1, opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="h-36 w-36 rounded-full bg-indigo-500/20 blur-3xl"
        />
      </motion.div>
    </div>
  );
}
