import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import SkillsSection from "@/components/sections/skills";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";

function MainPage() {
  return (
    <SmoothScroll>
      <main className="overflow-x-hidden bg-white [font-family:Arial,sans-serif]">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        {/* <ExperienceSection /> */}
        <ProjectsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
