"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface OrbitalSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
}

const SIZE_CLASSES = {
  sm: "h-7 w-7",
  md: "h-11 w-11",
  lg: "h-16 w-16",
};

export function OrbitalSpinner({
  size = "md",
  label,
}: OrbitalSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex flex-col items-center justify-center gap-3"
    >
      <div className={`relative ${SIZE_CLASSES[size]}`}>
        {/* Outer Rose Arc */}
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-2 border-white/10 border-t-[#ff4d6d] border-r-[#ff4d6d]/50"
          style={{ animationDuration: "0.95s" }}
        />
        {/* Inner Counter-Rotating Cyan Arc */}
        <span
          aria-hidden="true"
          className="absolute inset-[5px] animate-spin rounded-full border-2 border-transparent border-b-[#38bdf8] border-l-[#818cf8]"
          style={{
            animationDuration: "1.35s",
            animationDirection: "reverse",
          }}
        />
        {/* Center Pulse Core */}
        <span
          aria-hidden="true"
          className="absolute inset-0 m-auto h-2 w-2 rounded-full bg-white/85 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
        />
      </div>
      {label ? (
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
          {label}
        </span>
      ) : (
        <span className="sr-only">Loading...</span>
      )}
    </div>
  );
}

export function SectionSpinner({ label = "Loading section..." }: { label?: string }) {
  return (
    <div className="mx-auto my-8 flex min-h-[260px] w-full max-w-6xl items-center justify-center px-4 sm:px-8">
      <div className="flex w-full flex-col items-center justify-center rounded-3xl border border-white/[0.07] bg-[#090c16]/60 py-16 backdrop-blur-md">
        <OrbitalSpinner size="md" label={label} />
      </div>
    </div>
  );
}

export function InitialPageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const raf = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(raf);
    }

    let dismissed = false;
    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      setVisible(false);
    };

    const minTimer = setTimeout(() => {
      if (document.readyState === "complete") {
        finish();
      }
    }, 450);

    const maxTimer = setTimeout(finish, 1200);

    const onLoad = () => {
      setTimeout(finish, 260);
    };

    if (document.readyState !== "complete") {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -16,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-label="Loading chamudika.dev portfolio"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#05060b]/98 px-6 backdrop-blur-2xl"
        >
          <div className="relative flex flex-col items-center gap-5">
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full bg-gradient-to-tr from-[#ff4d6d]/20 via-[#818cf8]/15 to-[#38bdf8]/20 blur-3xl"
            />

            <OrbitalSpinner size="lg" />

            <div className="relative flex flex-col items-center gap-1.5 text-center">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                chamudika.dev
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
                Preparing experience
              </span>
            </div>

            {/* Progress Sweep Bar */}
            <div className="relative h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.05,
                  ease: "easeInOut",
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#ff4d6d] to-[#38bdf8]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
