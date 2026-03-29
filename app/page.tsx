"use client";

import Accessibility from "@/components/Accessibility";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import FloatingParticles from "@/components/FloatingParticles";
import ThemeProvider from "@/components/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        {/* Aurora animated gradient background */}
        <div className="aurora-bg" aria-hidden="true" />

        {/* Floating particles canvas */}
        <FloatingParticles />

        {/* Navigation */}
        <Navbar />

        {/* Page sections */}
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <Accessibility />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}
