import { AboutTimelineSection } from "@/components/AboutTimelineSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ScrollProgressBar } from "@/components/ParallaxPrimitives";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { VelocityMarquee } from "@/components/VelocityMarquee";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#05060b] text-[#f4f6fb] overflow-x-clip">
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
