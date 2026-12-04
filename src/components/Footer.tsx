"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticWrapper } from "./ParallaxPrimitives";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#04050a] py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-white">
            {PROFILE.brand}{" "}
            <span className="text-slate-500 font-normal">
              — {PROFILE.fullName}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            &copy; 2026 {PROFILE.shortName}. All Rights Reserved. Built with
            Next.js &amp; Framer Motion.
          </p>
        </div>

        <MagneticWrapper strength={0.25}>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-mono uppercase tracking-wider text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#ff4d6d]" />
          </button>
        </MagneticWrapper>
      </div>
    </footer>
  );
}
