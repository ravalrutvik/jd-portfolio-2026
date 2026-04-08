import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Blog from "@/components/Blog";
import Events from "@/components/Events";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Jaydeep Dangodara - JD SIR (Rajput) | Mathematics, Statistics, Economics Teacher",
  description: "Welcome to JD SIR (Rajput) - Experienced teacher offering Mathematics, Statistics, Economics, and B.A. classes. 5 years of teaching experience.",
  keywords: [
    "teacher near me",
    "best teacher",
    "home tutor",
    "private tutor",
    "tuition teacher",
    "school teacher",
    "online tutor",
    "subject teacher",
    "coaching teacher",
  ],
  openGraph: {
    title: "Jaydeep Dangodara - JD SIR (Rajput)",
    description: "Experienced teacher with 5 years of expertise in Mathematics, Statistics, Economics, and B.A. subjects.",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Introduction & Main CTA */}
      <Hero />

      {/* About Section - Biography & Teaching Philosophy */}
      <About />

      {/* Education Section - Academic Qualifications */}
      <Education />

      {/* Experience Section - Professional Teaching Experience */}
      <Experience />

      {/* Events Section - Workshops & Seminars */}
      {/* <Events /> */}

      {/* Blog Section - Study Tips & Educational Content */}
      {/* <Blog /> */}

      {/* Contact Section - Get in Touch */}
      <Contact />
    </main>
  );
}
