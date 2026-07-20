"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { ScrollProgressBar } from "@/components/motion";
import { HeroSection } from "@/sections/hero";
import { AboutSection } from "@/sections/about";
import { SkillsSection } from "@/sections/skills";
import { ServicesSection } from "@/sections/services";
import { PortfolioSection } from "@/sections/portfolio";
import { ExperienceSection } from "@/sections/experience";
import { TestimonialsSection } from "@/sections/testimonials";
import { BlogSection } from "@/sections/blog-preview";
import { CertificationsSection, AwardsSection } from "@/sections/certifications-awards";
import { GallerySection } from "@/sections/gallery";
import { FAQSection } from "@/sections/faq";
import { ContactSection } from "@/sections/contact";

export function HomePageClient() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <>
      <ScrollProgressBar />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <PortfolioSection />
        <ExperienceSection />
        <TestimonialsSection />
        <BlogSection />
        <CertificationsSection />
        <AwardsSection />
        <GallerySection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
