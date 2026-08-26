"use client";

import { ArrowUp } from "lucide-react";
import { site } from "@/lib/content";
import { scrollToTop } from "@/lib/smooth-scroll";

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-background px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}.
        </p>

        <button
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 rounded-full border border-border-subtle px-4 py-2 transition-colors hover:border-white/25 hover:text-white"
        >
          Back to top
          <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
