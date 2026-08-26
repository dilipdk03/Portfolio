import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-[130px]"
      />
      <div aria-hidden className="grid-bg absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          Error 404
        </span>

        <h1 className="text-gradient mt-6 text-[clamp(4rem,16vw,10rem)] font-bold leading-none tracking-tighter">
          404
        </h1>

        <p className="mt-6 max-w-md text-lg text-muted">
          That page does not exist — it may have moved, or never did.
        </p>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-black transition-transform duration-300 hover:scale-[1.03]"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
