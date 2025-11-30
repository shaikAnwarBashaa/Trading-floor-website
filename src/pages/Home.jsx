// src/pages/Home.jsx
import React from "react";
import Hero from "../components/Hero";
import WelcomeSection from "../components/WelcomeSection";
import ServicesSection from "../components/ServicesSection";
import PlatformSection from "../components/PlatformSection";
import FeaturesSection from "../components/FeaturesSection";
import WhyChooseSection from "../components/WhyChooseSection";
import LearnAnywhere from "../components/LearnAnywhere";
import TestimonialsSection from "../components/TestimonialsSection";
import TrustedBySection from "../components/TrustedBySection";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <WelcomeSection />
      <ServicesSection />
      <PlatformSection />
      <FeaturesSection />
      <WhyChooseSection />
      <LearnAnywhere />
      <TestimonialsSection />
      <TrustedBySection />
      <ContactSection />
    </>
  );
}
