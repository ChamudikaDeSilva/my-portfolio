import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "chamudika.dev | Chamudika De Silva — Software Engineer",
  description:
    "Modern parallax portfolio of Hasini Chamudika De Silva (chamudika.dev) — Software Engineer specializing in full-stack web systems, Spring Boot, Laravel, Next.js, mobile applications, and applied AI.",
  keywords: [
    "Chamudika De Silva",
    "Hasini Chamudika De Silva",
    "chamudika.dev",
    "Software Engineer",
    "Full Stack Software Engineer",
    "Next.js Portfolio",
    "Spring Boot",
    "Laravel",
    "AI Development",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#05060b] text-[#f4f6fb] selection:bg-[#ff4d6d]/35 selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
