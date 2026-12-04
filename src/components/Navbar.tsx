"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticWrapper } from "./ParallaxPrimitives";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 48);
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 pt-4 pointer-events-none">
      <motion.nav
        aria-label="Primary Navigation"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto flex w-full items-center justify-between rounded-full border transition-all duration-500 ${
          scrolled
            ? "max-w-4xl border-white/[0.12] bg-[#090c16]/85 px-3 py-2 shadow-[0_18px_45px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
            : "max-w-6xl border-white/[0.08] bg-[#090c16]/60 px-4 py-2.5 backdrop-blur-xl"
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={() => handleLinkClick("home")}
          className="group flex items-center gap-2.5 pl-1.5"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ff4d6d] via-[#818cf8] to-[#38bdf8] p-[1.5px]">
            <span className="flex h-full w-full items-center justify-center rounded-full bg-[#070911] font-mono text-[11px] font-semibold tracking-tighter text-white">
              CD
            </span>
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
            {PROFILE.brand}
          </span>
          <span className="hidden h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] sm:inline-block" />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative isolate inline-block rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 lg:px-3.5 lg:text-sm ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 z-0 rounded-full border border-white/15 bg-white/[0.11]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <MagneticWrapper strength={0.2}>
            <a
              href="#contact"
              onClick={() => handleLinkClick("contact")}
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff4d6d] to-[#e11d48] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(255,77,109,0.35)] transition hover:brightness-110 sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </MagneticWrapper>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto absolute top-20 left-4 right-4 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-white/12 bg-[#0a0d18]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => handleLinkClick(link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      activeId === link.id
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {activeId === link.id && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d6d]" />
                    )}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-3 border-t border-white/10 pt-3">
              <a
                href="#contact"
                onClick={() => handleLinkClick("contact")}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff4d6d] to-[#e11d48] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
