"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  GraduationCap,
  Mail,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";
import { OrbitalSpinner } from "./Loaders";
import { AnimatedCounter, MagneticWrapper } from "./ParallaxPrimitives";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [autoFlipEnabled, setAutoFlipEnabled] = useState(true);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!autoFlipEnabled || isCardHovered) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const flipTimer = setInterval(() => {
      setIsFlipped((prev) => !prev);
    }, 5200);
    return () => clearInterval(flipTimer);
  }, [autoFlipEnabled, isCardHovered]);

  const handleManualFlip = () => {
    setAutoFlipEnabled(false);
    setIsFlipped((prev) => !prev);
  };

  // Scroll-linked multi-layer parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgOrbY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const leftColumnY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const floatingChipTopY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const floatingChipBottomY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  // Interactive cursor 3D tilt for portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [7, -7]);
  const badgeShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [14, -14]);
  const badgeShiftY = useTransform(smoothMouseY, [-0.5, 0.5], [10, -10]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleCardPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pt-24 pb-10 sm:pt-32 sm:pb-12 lg:pt-36"
    >
      {/* Parallax Layer 0: Deep atmospheric aura & grid */}
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 -z-20 bg-architect-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_45%,transparent_100%)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: bgOrbY }}
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full bg-[#ff4d6d]/18 blur-[120px]" />
        <div className="absolute top-[18%] right-[8%] h-[460px] w-[460px] rounded-full bg-[#38bdf8]/14 blur-[130px]" />
        <div className="absolute bottom-[5%] left-[42%] h-[360px] w-[360px] rounded-full bg-[#818cf8]/14 blur-[120px]" />
      </motion.div>

      {/* Parallax Layer 1: Giant Kinetic Watermark Strip */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none absolute top-[46%] left-0 -z-10 hidden whitespace-nowrap select-none font-display text-[10vw] font-bold uppercase leading-none tracking-tighter text-white/[0.025] lg:block"
      >
        CHAMUDIKA DE SILVA • SOFTWARE ENGINEER • CHAMUDIKA.DEV •
      </motion.div>

      {/* Main Grid */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-8"
      >
        {/* Left Editorial Column */}
        <motion.div
          style={{ y: leftColumnY }}
          className="relative z-10 lg:col-span-7"
        >
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-medium text-emerald-300 sm:mb-6 sm:px-4 sm:text-xs"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">{PROFILE.availability}</span>
          </motion.div>

          {/* Masked Headline */}
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-sm uppercase tracking-[0.24em] text-[#ff4d6d] sm:text-base"
            >
              {PROFILE.greeting}
            </motion.p>
          </div>

          <div className="mt-2 overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.2rem] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.75rem] xl:text-[3.95rem]"
            >
              <span className="text-gradient-editorial">
                {PROFILE.shortName}
              </span>
            </motion.h1>
          </div>

          {/* Animated Role Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-5 flex items-center gap-2.5 sm:gap-3"
          >
            <span className="inline-flex h-7 shrink-0 items-center rounded-md border border-white/10 bg-white/[0.04] px-2.5 font-mono text-xs text-slate-400">
              ~/role
            </span>
            <div className="relative h-7 min-w-0 flex-1 overflow-hidden sm:h-8">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.headlineRoles[roleIndex]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 right-0 flex items-center truncate font-display text-base font-semibold text-sky-300 sm:text-xl md:text-2xl"
                >
                  {PROFILE.headlineRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Bio Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {PROFILE.bioLead}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticWrapper strength={0.22}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_12px_35px_rgba(255,255,255,0.18)] transition hover:bg-slate-100"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticWrapper>

            {/* Compact Social Row */}
            <div className="flex items-center gap-2 pl-1">
              {[
                {
                  href: PROFILE.contact.github,
                  label: "GitHub",
                  icon: GitHubIcon,
                },
                {
                  href: PROFILE.contact.linkedin,
                  label: "LinkedIn",
                  icon: LinkedInIcon,
                },
                {
                  href: `mailto:${PROFILE.contact.email}`,
                  label: "Email",
                  icon: Mail,
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <MagneticWrapper key={social.label} strength={0.3}>
                    <a
                      href={social.href}
                      target={
                        social.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </MagneticWrapper>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Interactive 3D Parallax Portrait Monolith */}
        <motion.div
          style={{ y: portraitParallaxY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:col-span-5 lg:max-w-none"
        >
          <div
            onPointerMove={handleCardPointerMove}
            onPointerEnter={() => setIsCardHovered(true)}
            onPointerLeave={() => {
              setIsCardHovered(false);
              handleCardPointerLeave();
            }}
            style={{ perspective: 1200 }}
            className="relative mx-auto aspect-[3/3.9] w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[420px]"
          >
            {/* Rotating Orbital Halo */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-white/[0.08] sm:-inset-6"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -inset-12 hidden rounded-full border border-dashed border-[#ff4d6d]/15 sm:block"
            />

            {/* Outer 3D Cursor Tilt Container */}
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative h-full w-full"
            >
              {/* Inner 3D 180-Degree Flip Container */}
              <motion.div
                role="button"
                tabIndex={0}
                aria-label={
                  isFlipped
                    ? "Showing stylized developer avatar. Click to flip to original portrait."
                    : "Showing original portrait. Click to flip to stylized developer avatar."
                }
                onClick={handleManualFlip}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleManualFlip();
                  }
                }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 170, damping: 22 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-full w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d6d] rounded-[2rem]"
              >
                {/* FRONT FACE: Original Portrait */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b0e1a] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
                >
                  {/* Full-bleed Original Photo + Loading Spinner */}
                  {!portraitLoaded && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0b0e1a]/90">
                      <OrbitalSpinner size="md" label="Loading photo" />
                    </div>
                  )}
                  <Image
                    src={PROFILE.portrait}
                    alt="Chamudika De Silva — Original Portrait"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 420px"
                    onLoad={() => setPortraitLoaded(true)}
                    onError={() => setPortraitLoaded(true)}
                    className={`object-cover object-[58%_24%] transition-opacity duration-500 ${
                      portraitLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Subtle Top & Bottom Vignettes */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#060811]/70 via-[#060811]/25 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#060811] via-[#060811]/85 to-transparent"
                  />

                  {/* Top-Right Mode Switch Indicator */}
                  <div className="relative z-20 flex items-center justify-end px-5 pt-4 font-mono text-[11px] text-slate-200">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060811]/70 px-3 py-1 backdrop-blur-md transition hover:border-white/30">
                      <RefreshCw className="h-3 w-3 text-[#ff4d6d]" />
                      <span>Photo · Flip</span>
                    </span>
                  </div>

                  {/* Card Footer */}
                  <div className="absolute inset-x-5 bottom-4 z-20 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-300">
                        Full-Stack Engineer
                      </p>
                      <p className="font-display text-base font-bold text-white">
                        Hasini Chamudika
                      </p>
                    </div>
                    <span className="rounded-full border border-white/15 bg-[#060811]/75 px-3 py-1 font-mono text-[11px] text-sky-300 backdrop-blur-md">
                      BSc • MSc
                    </span>
                  </div>
                </div>

                {/* BACK FACE: Generated Developer Avatar */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 overflow-hidden rounded-[2rem] border border-[#ff4d6d]/35 bg-[#080b16] shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
                >
                  {!avatarLoaded && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#080b16]/90">
                      <OrbitalSpinner size="md" label="Loading avatar" />
                    </div>
                  )}
                  <Image
                    src={PROFILE.avatar}
                    alt="Chamudika De Silva — Stylized Developer Avatar"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 90vw, 420px"
                    onLoad={() => setAvatarLoaded(true)}
                    onError={() => setAvatarLoaded(true)}
                    className={`object-cover object-top transition-opacity duration-500 ${
                      avatarLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#060811]/65 via-[#060811]/20 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#060811] via-[#060811]/85 to-transparent"
                  />

                  {/* Top-Right Mode Switch Indicator */}
                  <div className="relative z-20 flex items-center justify-end px-5 pt-4 font-mono text-[11px] text-slate-200">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-[#060811]/70 px-3 py-1 text-sky-300 backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-[#ff4d6d]" />
                      <span>Avatar · Flip</span>
                    </span>
                  </div>

                  {/* Card Footer */}
                  <div className="absolute inset-x-5 bottom-4 z-20 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-sky-300">
                        AI Avatar Mode
                      </p>
                      <p className="font-display text-base font-bold text-white">
                        Hasini Chamudika
                      </p>
                    </div>
                    <span className="rounded-full border border-[#ff4d6d]/35 bg-[#060811]/75 px-3 py-1 font-mono text-[11px] text-[#ff758f] backdrop-blur-md">
                      chamudika.dev
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Parallax Chip 1 — Top Left */}
            <motion.div
              style={{
                y: floatingChipTopY,
                x: badgeShiftX,
              }}
              className="absolute -top-4 left-2 z-30 hidden sm:-left-6 sm:block lg:-left-10"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ff4d6d]/20 text-[#ff4d6d]">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono text-slate-400">
                    2026 Feb — Present
                  </p>
                  <p className="text-xs font-semibold text-white">
                    People&apos;s Bank · SE
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Parallax Chip 2 — Middle Right */}
            <motion.div
              style={{
                y: floatingChipBottomY,
                x: badgeShiftY,
              }}
              className="absolute top-[54%] -right-4 z-30 hidden sm:block lg:-right-9"
            >
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono text-slate-400">
                    Postgraduate
                  </p>
                  <p className="text-xs font-semibold text-white">
                    MSc Enterprise Dev
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Parallax Chip 3 — Lower Left */}
            <motion.div
              style={{ y: floatingChipBottomY }}
              className="absolute bottom-24 -left-6 z-30 hidden md:block lg:-left-8"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.9,
                }}
                className="glass-panel flex items-center gap-2 rounded-xl px-3 py-2 shadow-xl"
              >
                <Cpu className="h-4 w-4 text-violet-300" />
                <span className="text-xs font-medium text-slate-200">
                  AI &amp; Computer Vision
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile Compact Highlights Strip (Replaces Hidden Floating Chips on <640px) */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0c1020]/90 px-3 py-1.5 text-[11px] font-medium text-slate-200">
              <Code2 className="h-3.5 w-3.5 text-[#ff4d6d]" />
              People&apos;s Bank · SE
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0c1020]/90 px-3 py-1.5 text-[11px] font-medium text-slate-200">
              <GraduationCap className="h-3.5 w-3.5 text-sky-300" />
              MSc Enterprise Dev
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0c1020]/90 px-3 py-1.5 text-[11px] font-medium text-slate-200">
              <Cpu className="h-3.5 w-3.5 text-violet-300" />
              AI &amp; Vision
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Metrics & Scroll Indicator */}
      <div className="mx-auto mt-10 w-full max-w-6xl px-4 sm:mt-14 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.08] bg-[#0a0d17]/75 p-3.5 backdrop-blur-xl sm:grid-cols-4 sm:gap-6 sm:p-6"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 sm:rounded-none sm:border-0 sm:border-r sm:border-white/[0.06] sm:bg-transparent sm:p-0 sm:pr-4 sm:last:border-r-0"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </span>
              <span className="mt-1 text-xs text-slate-400 sm:text-sm">
                {metric.label}
              </span>
            </div>
          ))}
        </motion.div>

        <div className="mt-6 flex justify-center">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-slate-400 transition hover:text-white"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#ff4d6d]" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
