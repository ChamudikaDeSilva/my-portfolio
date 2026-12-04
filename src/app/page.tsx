import dynamic from "next/dynamic";
import { HeroSection } from "@/components/HeroSection";
import { InitialPageLoader, SectionSpinner } from "@/components/Loaders";
import { Navbar } from "@/components/Navbar";
import { ScrollProgressBar } from "@/components/ParallaxPrimitives";
import { VelocityMarquee } from "@/components/VelocityMarquee";

const AboutTimelineSection = dynamic(
  () =>
    import("@/components/AboutTimelineSection").then(
      (mod) => mod.AboutTimelineSection
    ),
  {
    loading: () => <SectionSpinner label="Loading Journey & Timeline..." />,
  }
);

const ServicesSection = dynamic(
  () =>
    import("@/components/ServicesSection").then((mod) => mod.ServicesSection),
  {
    loading: () => <SectionSpinner label="Loading Capabilities..." />,
  }
);

const SkillsSection = dynamic(
  () => import("@/components/SkillsSection").then((mod) => mod.SkillsSection),
  {
    loading: () => <SectionSpinner label="Loading Technical Arsenal..." />,
  }
);

const ProjectsSection = dynamic(
  () =>
    import("@/components/ProjectsSection").then((mod) => mod.ProjectsSection),
  {
    loading: () => <SectionSpinner label="Loading Case Studies..." />,
  }
);

const ContactSection = dynamic(
  () =>
    import("@/components/ContactSection").then((mod) => mod.ContactSection),
  {
    loading: () => <SectionSpinner label="Loading Contact Hub..." />,
  }
);

const Footer = dynamic(
  () => import("@/components/Footer").then((mod) => mod.Footer),
  {
    loading: () => <SectionSpinner label="Loading Footer..." />,
  }
);

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#05060b] text-[#f4f6fb] overflow-x-clip">
      <InitialPageLoader />

      {/* Subtle Film Grain Atmosphere */}
      <div
        aria-hidden="true"
        className="bg-film-grain pointer-events-none fixed inset-0 z-30 opacity-40 mix-blend-soft-light"
      />

      <ScrollProgressBar />
      <Navbar />

      <main>
        <HeroSection />
        <VelocityMarquee />
        <AboutTimelineSection />
        <ServicesSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
