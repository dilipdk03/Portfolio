"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, ExternalLink } from "lucide-react";
import { site } from "@/lib/content";

const SUBJECT = `Hello ${site.name.split(" ")[0]}`;
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  site.email
)}&su=${encodeURIComponent(SUBJECT)}`;

/** Clipboard API needs a secure context; fall back for plain http. */
async function copyEmail(): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(site.email);
      return true;
    }
    const el = document.createElement("textarea");
    el.value = site.email;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Contact trigger that never dead-ends. A bare `mailto:` link does nothing at
 * all when the visitor has no mail client registered, so this offers the
 * webmail and copy routes alongside it.
 */
export default function EmailAction({
  label,
  className,
  icon,
}: {
  label: string;
  className?: string;
  icon?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const handleCopy = async () => {
    const ok = await copyEmail();
    setCopied(ok);
    if (!ok) window.prompt("Copy my email address:", site.email);
  };

  return (
    <div ref={wrapRef} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={className}
      >
        {label}
        {icon}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Contact options"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 mt-3 w-64 -translate-x-1/2 overflow-hidden rounded-2xl border border-border-subtle bg-black/90 p-1.5 text-left shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            <div className="px-3 pb-2 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {site.email}
            </div>

            <button
              type="button"
              role="menuitem"
              onClick={handleCopy}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              {copied ? (
                <Check size={15} className="text-emerald-400" />
              ) : (
                <Copy size={15} className="text-muted" />
              )}
              {copied ? "Copied to clipboard" : "Copy address"}
            </button>

            <a
              role="menuitem"
              href={gmailUrl}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ExternalLink size={15} className="text-muted" />
              Compose in Gmail
            </a>

            <a
              role="menuitem"
              href={`mailto:${site.email}?subject=${encodeURIComponent(SUBJECT)}`}
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Mail size={15} className="text-muted" />
              Open mail app
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
