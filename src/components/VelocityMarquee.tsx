"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from "@/data/portfolio";

function MarqueeTrack({
  items,
  baseVelocity,
  accent,
}: {
  items: string[];
  baseVelocity: number;
  accent?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    let moveBy = directionFactor.current * baseVelocity * dt;

    const v = velocityFactor.get();
    if (v < 0) directionFactor.current = -1;
    else if (v > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(v), 2.5);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (val) => `${val}%`);
  const doubled = [...items, ...items];

  return (
    <div className="flex overflow-hidden select-none">
      <motion.div
        style={{ x }}
        className="flex shrink-0 items-center gap-6 whitespace-nowrap will-change-transform"
      >
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6">
            <span
              className={`font-display text-lg font-bold tracking-tight sm:text-2xl md:text-3xl ${
                accent
                  ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)]"
                  : "text-slate-200/90"
              }`}
            >
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#ff4d6d] to-[#38bdf8]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee() {
  return (
    <section
      aria-label="Core Technologies Marquee"
      className="relative overflow-hidden border-y border-white/[0.07] bg-[#080b14]/80 py-5 backdrop-blur-sm sm:py-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#05060b] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#05060b] to-transparent sm:w-20"
      />

      <div className="flex flex-col gap-4">
        <MarqueeTrack items={MARQUEE_ROW_ONE} baseVelocity={-2.8} />
        <MarqueeTrack items={MARQUEE_ROW_TWO} baseVelocity={2.4} accent />
      </div>
    </section>
  );
}
