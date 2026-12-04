"use client";

import { BrainCircuit, Code2, Layers, PenTool, Smartphone } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import {
  FadeUpReveal,
  ParallaxLayer,
  SectionEyebrow,
  SpotlightCard,
} from "./ParallaxPrimitives";

const ICON_MAP = {
  code: Code2,
  layout: PenTool,
  layers: Layers,
  brain: BrainCircuit,
  smartphone: Smartphone,
};

function ServiceBentoCard({
  service,
  accent,
  delay,
}: {
  service: ServiceItem;
  accent: "rose" | "sky";
  delay: number;
}) {
  const Icon = ICON_MAP[service.iconName];
  const isRose = accent === "rose";

  return (
    <FadeUpReveal delay={delay} className="h-full">
      <SpotlightCard
        glowColor={
          isRose ? "rgba(255, 77, 109, 0.18)" : "rgba(56, 189, 248, 0.18)"
        }
        className="flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8"
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 ${
                isRose
                  ? "bg-gradient-to-br from-[#ff4d6d]/20 to-[#818cf8]/15 text-[#ff6b85]"
                  : "bg-gradient-to-br from-sky-500/20 to-indigo-500/15 text-sky-300"
              }`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span className="font-mono text-xs tracking-widest text-slate-500">
              {service.number}
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-bold text-white">
            {service.title}
          </h3>
          <p
            className={`mt-1.5 text-xs font-mono uppercase tracking-wider ${
              isRose ? "text-sky-300/85" : "text-[#ff758f]"
            }`}
          >
            {service.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {service.description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
          {service.deliverables.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </SpotlightCard>
    </FadeUpReveal>
  );
}

export function ServicesSection() {
  const topRow = SERVICES.slice(0, 2);
  const bottomRow = SERVICES.slice(2);

  return (
    <section id="services" className="relative py-16 sm:py-24 lg:py-32">
      {/* Background Parallax Accent */}
      <ParallaxLayer
        offset={-45}
        className="pointer-events-none absolute top-1/3 left-[5%] -z-10"
      >
        <div className="h-80 w-80 rounded-full bg-[#ff4d6d]/12 blur-[120px]" />
      </ParallaxLayer>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        <FadeUpReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow index="02" label="Capabilities" />
            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Services crafted for{" "}
              <span className="text-gradient-editorial">modern products.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            From interactive web frontends and enterprise systems to applied AI
            solutions and cross-platform mobile applications.
          </p>
        </FadeUpReveal>

        {/* Top 2-Column Staggered Parallax Row */}
        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 md:gap-8">
          {topRow[0] && (
            <ParallaxLayer offset={10}>
              <ServiceBentoCard service={topRow[0]} accent="rose" delay={0} />
            </ParallaxLayer>
          )}
          {topRow[1] && (
            <ParallaxLayer offset={-10} className="md:mt-6">
              <ServiceBentoCard
                service={topRow[1]}
                accent="sky"
                delay={0.08}
              />
            </ParallaxLayer>
          )}
        </div>

        {/* Bottom 3-Column Bento Row */}
        <div className="mt-5 grid gap-5 md:mt-8 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {bottomRow.map((service, idx) => (
            <ParallaxLayer
              key={service.id}
              offset={idx === 1 ? -10 : 10}
              className="h-full"
            >
              <ServiceBentoCard
                service={service}
                accent={idx % 2 === 0 ? "sky" : "rose"}
                delay={0.1 + idx * 0.06}
              />
            </ParallaxLayer>
          ))}
        </div>
      </div>
    </section>
  );
}
