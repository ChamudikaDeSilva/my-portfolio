"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import {
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
} from "./BrandIcons";
import {
  FadeUpReveal,
  MagneticWrapper,
  ParallaxLayer,
  SectionEyebrow,
  SpotlightCard,
} from "./ParallaxPrimitives";

const INQUIRY_TOPICS = [
  "Full-Stack Web App",
  "AI Development",
  "Mobile Applications",
  "UI/UX & Frontend",
  "Enterprise System",
];

const ENGAGEMENT_MODES = [
  "Freelance Build",
  "Collaboration",
  "Technical Advisory",
];

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<
    "email" | "phone" | "template" | null
  >(null);
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [engagement, setEngagement] = useState(ENGAGEMENT_MODES[0]);

  const handleCopy = async (
    value: string,
    field: "email" | "phone" | "template"
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const quickMessage = `Hi Chamudika,\n\nI'd love to connect regarding a ${topic} project (${engagement}). Let me know a good time to discuss scope and next steps!`;
  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    `[${engagement}] ${topic}`
  )}&body=${encodeURIComponent(quickMessage)}`;
  const whatsappHref = `${PROFILE.contact.whatsappUrl}?text=${encodeURIComponent(
    quickMessage
  )}`;

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32">
      <ParallaxLayer
        offset={50}
        className="pointer-events-none absolute top-12 right-[8%] -z-10"
      >
        <div className="h-80 w-80 rounded-full bg-[#ff4d6d]/14 blur-[130px]" />
      </ParallaxLayer>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        <FadeUpReveal className="max-w-2xl">
          <SectionEyebrow index="05" label="Contact" />
          <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            Let&apos;s work together on your{" "}
            <span className="text-gradient-accent">next build.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Have an enterprise platform, sleek web or mobile product, or AI
            system in mind? Pick a topic to launch a direct conversation via
            email or WhatsApp.
          </p>
        </FadeUpReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <FadeUpReveal delay={0.05}>
              <SpotlightCard className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#ff4d6d]/15 text-[#ff6b85] sm:h-11 sm:w-11">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Email Me
                      </p>
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="mt-0.5 block break-all font-display text-sm font-bold text-white transition hover:text-[#ff6b85] sm:break-normal sm:text-lg"
                      >
                        {PROFILE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy email address"
                    onClick={() => handleCopy(PROFILE.contact.email, "email")}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </FadeUpReveal>

            <FadeUpReveal delay={0.1}>
              <SpotlightCard className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-sky-500/15 text-sky-300 sm:h-11 sm:w-11">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Call / WhatsApp
                      </p>
                      <a
                        href={`tel:${PROFILE.contact.phone}`}
                        className="mt-0.5 block font-display text-sm font-bold text-white transition hover:text-sky-300 sm:text-lg"
                      >
                        {PROFILE.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy phone number"
                    onClick={() => handleCopy(PROFILE.contact.phone, "phone")}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </FadeUpReveal>

            <FadeUpReveal delay={0.15}>
              <SpotlightCard className="p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Connect Across Platforms
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {[
                    {
                      label: "GitHub",
                      href: PROFILE.contact.github,
                      icon: GitHubIcon,
                    },
                    {
                      label: "LinkedIn",
                      href: PROFILE.contact.linkedin,
                      icon: LinkedInIcon,
                    },
                    {
                      label: "WhatsApp",
                      href: PROFILE.contact.whatsappUrl,
                      icon: MessageCircle,
                    },
                    {
                      label: "Facebook",
                      href: PROFILE.contact.facebook,
                      icon: FacebookIcon,
                    },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <MagneticWrapper key={social.label} strength={0.25}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#ff4d6d]" />
                          <span>{social.label}</span>
                        </a>
                      </MagneticWrapper>
                    );
                  })}
                </div>
              </SpotlightCard>
            </FadeUpReveal>
          </div>

          {/* Client-Side Quick-Connect Concierge (No Backend Required) */}
          <FadeUpReveal delay={0.12} className="lg:col-span-7">
            <SpotlightCard
              glowColor="rgba(129, 140, 248, 0.16)"
              className="flex h-full flex-col justify-between p-5 sm:p-8"
            >
              <div className="space-y-6">
                {/* Availability Banner */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    <span>Instant Direct Connect</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-sky-300" />
                      Sri Lanka (UTC+5:30)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#ff4d6d]" />
                      Usually replies &lt; 24h
                    </span>
                  </div>
                </div>

                {/* Topic Selector */}
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    1. Choose Project Focus
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {INQUIRY_TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                            active
                              ? "bg-white text-slate-950 shadow-sm"
                              : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Engagement Type */}
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    2. Engagement Type
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {ENGAGEMENT_MODES.map((mode) => {
                      const active = engagement === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setEngagement(mode)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                            active
                              ? "border border-[#ff4d6d]/50 bg-[#ff4d6d]/20 text-white"
                              : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Generated Intro Preview */}
                <div className="rounded-2xl border border-white/10 bg-[#070a13]/90 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Ready-to-Send Intro
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(quickMessage, "template")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                      {copiedField === "template" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <motion.p
                    key={`${topic}-${engagement}`}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="mt-3 whitespace-pre-line font-mono text-xs leading-relaxed text-slate-300"
                  >
                    {quickMessage}
                  </motion.p>
                </div>
              </div>

              {/* Instant Action Launchers */}
              <div className="mt-6 flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                  <a
                    href={mailtoHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff4d6d] to-[#e11d48] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(255,77,109,0.35)] transition hover:brightness-110 sm:w-auto"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Email Draft</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white sm:w-auto"
                  >
                    <LinkedInIcon className="h-4 w-4 text-sky-300" />
                    <span>LinkedIn</span>
                  </a>
                </MagneticWrapper>
              </div>
            </SpotlightCard>
          </FadeUpReveal>
        </div>
      </div>
    </section>
  );
}
