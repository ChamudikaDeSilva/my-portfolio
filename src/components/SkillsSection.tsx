"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Grid2X2 } from "lucide-react";
import { SKILLS, type SkillItem } from "@/data/portfolio";
import {
  FadeUpReveal,
  ParallaxLayer,
  SectionEyebrow,
  SpotlightCard,
} from "./ParallaxPrimitives";
import { SkillIconBadge } from "./TechIcons";

const CATEGORIES: Array<"All" | SkillItem["category"]> = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "AI & DevOps",
];

const CATEGORY_DOT: Record<SkillItem["category"], string> = {
  Languages: "bg-[#ff4d6d]",
  Frontend: "bg-sky-400",
  Backend: "bg-violet-400",
  Databases: "bg-emerald-400",
  "AI & DevOps": "bg-amber-400",
};

const CATEGORY_BAR: Record<SkillItem["category"], string> = {
  Languages: "from-[#ff4d6d] to-rose-400",
  Frontend: "from-sky-400 to-cyan-300",
  Backend: "from-violet-400 to-indigo-400",
  Databases: "from-emerald-400 to-teal-300",
  "AI & DevOps": "from-amber-400 to-orange-400",
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [viewMode, setViewMode] = useState<"constellation" | "meters">(
    "constellation"
  );

  const filteredSkills =
    selectedCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-16 sm:py-24 lg:py-32">
      <ParallaxLayer
        offset={40}
        className="pointer-events-none absolute right-[10%] bottom-16 -z-10"
      >
        <div className="h-72 w-72 rounded-full bg-sky-500/12 blur-[120px]" />
      </ParallaxLayer>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        <FadeUpReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionEyebrow index="03" label="Technical Arsenal" />
            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Stacks &amp; tools across the{" "}
              <span className="text-gradient-accent">full spectrum.</span>
            </h2>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex w-full shrink-0 self-start rounded-full border border-white/10 bg-white/[0.04] p-1 sm:w-auto">
            {[
              { id: "constellation", label: "Stack Grid", icon: Grid2X2 },
              { id: "meters", label: "Proficiency View", icon: BarChart3 },
            ].map((mode) => {
              const Icon = mode.icon;
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() =>
                    setViewMode(mode.id as "constellation" | "meters")
                  }
                  className={`relative isolate inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition sm:flex-initial ${
                    active
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillsViewMode"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 z-0 rounded-full border border-white/15 bg-white/12"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </FadeUpReveal>

        {/* Category Filter Tabs */}
        <FadeUpReveal delay={0.1} className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative isolate rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "text-slate-950"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillsTabPill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                    className="absolute inset-0 z-0 rounded-full bg-white shadow-[0_6px_20px_rgba(255,255,255,0.2)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </FadeUpReveal>

        {/* Skills Content */}
        <div className="mt-10">
          {viewMode === "constellation" ? (
            <motion.div
              layout
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => (
                  <motion.div
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -4 }}
                  >
                    <SpotlightCard className="flex h-full flex-col justify-between p-4">
                      <div className="flex items-start justify-between gap-2">
                        <SkillIconBadge name={skill.name} />
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              CATEGORY_DOT[skill.category]
                            }`}
                          />
                          {skill.level && (
                            <span className="font-mono text-[11px] text-slate-400">
                              {skill.level}%
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="mt-4">
                        <p className="font-display text-sm font-bold text-white sm:text-base">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                          {skill.category}
                        </p>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div layout className="grid gap-4 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => (
                  <motion.div
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <SpotlightCard className="p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                          <SkillIconBadge name={skill.name} compact />
                          <span className="font-display text-sm font-bold text-white sm:text-base">
                            {skill.name}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                CATEGORY_DOT[skill.category]
                              }`}
                            />
                            {skill.category}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-sm font-semibold text-white">
                          {skill.level ?? 75}%
                        </span>
                      </div>
                      <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level ?? 75}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.9,
                            delay: Math.min(idx * 0.04, 0.35),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${
                            CATEGORY_BAR[skill.category]
                          }`}
                        />
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
