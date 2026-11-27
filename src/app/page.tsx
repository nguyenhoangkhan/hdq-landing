import React from "react";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CursorCompanion } from "@/components/ui/CursorCompanion";
import { SectionNotch } from "@/components/ui/SectionNotch";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { OverviewSection } from "@/components/sections/OverviewSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { FloatingContact } from "@/components/sections/FloatingContact";

export default function HomePage() {
  return (
    <SmoothScrollProvider
      overlay={
        <>
          <CursorCompanion />
          <Header />
          <FloatingContact />
        </>
      }
    >
      <main id="main-content">
        <HeroSection />
        <OverviewSection />
        <ServicesSection />
        <ProjectsSection />
        <SectionNotch topColor="#EBF3FC" bottomColor="#FFFFFF" />
        <ValuesSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <FooterSection />
    </SmoothScrollProvider>
  );
}
