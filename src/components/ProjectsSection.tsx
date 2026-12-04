"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FolderGit2,
  Terminal,
  X,
} from "lucide-react";
import {
  FEATURED_SYSTEMS,
  type FeaturedSystem,
  type ProjectCategory,
} from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import {
  FadeUpReveal,
  ParallaxLayer,
  SectionEyebrow,
  SpotlightCard,
} from "./ParallaxPrimitives";

type ProjectFilter = "All" | ProjectCategory;

const FILTERS: ProjectFilter[] = ["All", "AI & Data", "Full-Stack", "Enterprise"];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredSystems = useMemo(
    () =>
      filter === "All"
        ? FEATURED_SYSTEMS
        : FEATURED_SYSTEMS.filter((item) => item.category === filter),
    [filter]
  );

  const systemCount = filteredSystems.length;

  const activeSystem: FeaturedSystem | null =
    selectedIndex !== null ? filteredSystems[selectedIndex] ?? null : null;

  const handleClose = () => setSelectedIndex(null);

  const handlePrev = () => {
    setSelectedIndex((prev) => {
      if (prev === null || systemCount === 0) return null;
      return (prev - 1 + systemCount) % systemCount;
    });
  };

  const handleNext = () => {
    setSelectedIndex((prev) => {
      if (prev === null || systemCount === 0) return null;
      return (prev + 1) % systemCount;
    });
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => {
          if (prev === null || systemCount === 0) return null;
          return (prev - 1 + systemCount) % systemCount;
        });
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => {
          if (prev === null || systemCount === 0) return null;
          return (prev + 1) % systemCount;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, systemCount]);

  return (
    <section id="projects" className="relative py-16 sm:py-24 lg:py-32">
      <ParallaxLayer
        offset={-55}
        className="pointer-events-none absolute top-40 left-[4%] -z-10"
      >
        <div className="h-96 w-96 rounded-full bg-[#818cf8]/12 blur-[130px]" />
      </ParallaxLayer>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        {/* Header & GitHub Link */}
        <FadeUpReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow index="04" label="Selected Projects" />
            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Featured engineering{" "}
              <span className="text-gradient-editorial">case studies.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Real-world repositories spanning full-stack web systems, polyglot
              enterprise microservices, and applied AI / computer vision.
            </p>
          </div>

          <a
            href="https://github.com/ChamudikaDeSilva?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10 md:self-auto"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>All GitHub Repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </FadeUpReveal>

        {/* Filter Bar */}
        <FadeUpReveal delay={0.08} className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((key) => {
            const active = filter === key;
            const count =
              key === "All"
                ? FEATURED_SYSTEMS.length
                : FEATURED_SYSTEMS.filter((s) => s.category === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  setSelectedIndex(null);
                }}
                className={`relative isolate rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "text-slate-950"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectCategoryPill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                    className="absolute inset-0 z-0 rounded-full bg-white shadow-[0_6px_20px_rgba(255,255,255,0.2)]"
                  />
                )}
                <span className="relative z-10">
                  {key}{" "}
                  <span
                    className={`ml-1 font-mono text-[11px] ${
                      active ? "text-slate-600" : "text-slate-500"
                    }`}
                  >
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </FadeUpReveal>

        {/* Filtered Case Study Cards */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSystems.map((sys, idx) => (
              <motion.div
                layout
                key={sys.id}
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28 }}
                whileHover={{ y: -6 }}
                className="h-full"
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Architectural Blueprint Header */}
                    <div
                      className={`relative mb-5 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${sys.accentFrom} ${sys.accentTo} p-4`}
                    >
                      <div className="bg-architect-grid absolute inset-0 opacity-45" />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#05060b]/70 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                          <FolderGit2 className="h-3 w-3 text-[#ff4d6d]" />
                          {sys.metricsLabel}
                        </span>
                        <span className="font-mono text-[10px] text-slate-300/80">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="relative z-10 mt-5 font-mono text-[11px] text-slate-200/90">
                        {sys.categoryLabel}
                      </p>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-white">
                      {sys.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-sky-300">
                      {sys.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {sys.description}
                    </p>
                    <p className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 font-mono text-[11px] leading-relaxed text-slate-400">
                      {sys.architecture}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {sys.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-white"
                      >
                        <Terminal className="h-3.5 w-3.5" />
                        <span>Inspect Architecture</span>
                      </button>

                      <a
                        href={sys.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white transition hover:text-[#ff4d6d]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* System Architecture Inspector Modal */}
      <AnimatePresence>
        {activeSystem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeSystem.title}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0b0e18] shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
            >
              {/* Modal Header */}
              <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-[#ff4d6d]/35 bg-[#ff4d6d]/15 px-3 py-0.5 font-mono text-[11px] text-[#ff758f]">
                    {activeSystem.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredSystems.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous system"
                    onClick={handlePrev}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition hover:bg-white/15"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next system"
                    onClick={handleNext}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition hover:bg-white/15"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close modal"
                    onClick={handleClose}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-[#ff4d6d]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Modal Body */}
              <div className="overflow-y-auto overscroll-contain">
                {/* Gradient Banner */}
                <div
                  className={`relative border-b border-white/10 bg-gradient-to-br ${activeSystem.accentFrom} ${activeSystem.accentTo} p-5 sm:p-7`}
                >
                  <div className="bg-architect-grid absolute inset-0 opacity-45" />
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#05060b]/75 px-3 py-1 font-mono text-[11px] text-slate-200">
                      <Cpu className="h-3.5 w-3.5 text-sky-300" />
                      {activeSystem.metricsLabel}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                      {activeSystem.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-300">
                      {activeSystem.subtitle}
                    </p>
                  </div>
                </div>

                {/* Details Body */}
                <div className="space-y-5 p-5 sm:p-7">
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeSystem.description}
                </p>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Architecture Summary
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-200">
                    {activeSystem.architecture}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Key Engineering Highlights
                  </p>
                  <ul className="mt-3 space-y-2">
                    {activeSystem.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d6d]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {activeSystem.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={activeSystem.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 sm:w-auto"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Open Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
