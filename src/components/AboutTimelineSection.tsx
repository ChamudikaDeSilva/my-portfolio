"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Briefcase, CheckCircle2, GraduationCap, Sparkles } from "lucide-react";
import { PROFILE, TIMELINE } from "@/data/portfolio";
import {
  FadeUpReveal,
  ParallaxLayer,
  SectionEyebrow,
  SpotlightCard,
} from "./ParallaxPrimitives";

export function AboutTimelineSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const beamScaleY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1]),
    { stiffness: 130, damping: 24 }
  );

  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-32">
      {/* Subtle Parallax Glow */}
      <ParallaxLayer
        offset={50}
        className="pointer-events-none absolute top-20 right-[6%] -z-10"
      >
        <div className="h-72 w-72 rounded-full bg-[#818cf8]/14 blur-[110px]" />
      </ParallaxLayer>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:gap-14 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <FadeUpReveal>
            <SectionEyebrow index="01" label="About & Journey" />
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-5xl">
              Crafting full-stack systems with{" "}
              <span className="text-gradient-accent">precision</span> &amp;
              purpose.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {PROFILE.bioLead}
            </p>
          </FadeUpReveal>

          <FadeUpReveal delay={0.12} className="mt-7 space-y-4">
            {PROFILE.bioExtended.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-slate-400 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </FadeUpReveal>

          {/* Focus Highlights */}
          <FadeUpReveal delay={0.2} className="mt-8 flex flex-wrap gap-2.5">
            {[
              "Application Engineering",
              "Enterprise Systems",
              "Applied AI & Vision",
              "Containers & DevOps",
            ].map((focus) => (
              <span
                key={focus}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200"
              >
                <Sparkles className="h-3 w-3 text-[#ff4d6d]" />
                {focus}
              </span>
            ))}
          </FadeUpReveal>
        </div>

        {/* Right Scroll-Driven Beam Timeline */}
        <div ref={timelineRef} className="relative lg:col-span-7">
          <div className="relative pl-8 sm:pl-11">
            {/* Background Track Spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-white/[0.08] sm:left-[15px]"
            />
            {/* Scroll-Animated Glowing Spine */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: beamScaleY }}
              className="absolute top-2 bottom-2 left-[11px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#ff4d6d] via-[#818cf8] to-[#38bdf8] shadow-[0_0_14px_rgba(255,77,109,0.6)] sm:left-[15px]"
            />

            <div className="space-y-6 sm:space-y-8">
              {TIMELINE.map((item, idx) => {
                const isWork = item.kind === "experience";
                return (
                  <FadeUpReveal key={item.id} delay={idx * 0.08} className="relative">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[30px] flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[#05060b] sm:-left-[38px] ${
                        isWork
                          ? "border-[#ff4d6d] shadow-[0_0_12px_rgba(255,77,109,0.75)]"
                          : "border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isWork ? "bg-[#ff4d6d]" : "bg-sky-400"
                        }`}
                      />
                    </span>

                    <SpotlightCard
                      glowColor={
                        isWork
                          ? "rgba(255, 77, 109, 0.16)"
                          : "rgba(56, 189, 248, 0.16)"
                      }
                      className="p-5 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                            isWork
                              ? "border border-[#ff4d6d]/30 bg-[#ff4d6d]/12 text-[#ff758f]"
                              : "border border-sky-400/30 bg-sky-400/12 text-sky-300"
                          }`}
                        >
                          {isWork ? (
                            <Briefcase className="h-3.5 w-3.5" />
                          ) : (
                            <GraduationCap className="h-3.5 w-3.5" />
                          )}
                          {item.badge}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-sky-300/90">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                        {item.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d6d]" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </FadeUpReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
