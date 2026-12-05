"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LogoMarquee } from "@/components/LogoMarquee";
import { HowItWorks } from "@/components/HowItWorks";
import { FeaturesShowcase } from "@/components/FeaturesShowcase";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { WaitlistModal, type ModalType } from "@/components/WaitlistModal";
import { CustomCursor } from "@/components/CustomCursor";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleOpenWaitlist = (plan?: string) => {
    setSelectedPlan(plan || null);
    setModalType("waitlist");
    setIsModalOpen(true);
  };

  const handleOpenLogin = () => {
    setModalType("login");
    setIsModalOpen(true);
  };

  const handleOpenDemo = () => {
    setModalType("demo");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Interactive custom cursor with trailing dot and glow */}
      <CustomCursor />

      {/* Floating responsive navigation header with audio toggle */}
      <Navbar
        onOpenWaitlist={handleOpenWaitlist}
        onOpenLogin={handleOpenLogin}
      />

      <main id="top" className="relative flex min-h-screen flex-col overflow-x-hidden">
        {/* Parallax Hero section with alpine canvas particles and live counter */}
        <Hero onOpenWaitlist={() => handleOpenWaitlist()} />

        {/* Continuous logo partner marquee */}
        <LogoMarquee />

        {/* 4-Step interactive workspace walkthrough */}
        <HowItWorks onOpenWaitlist={() => handleOpenWaitlist()} />

        {/* 3D tilt interactive feature showcase with 4 tabs and Kanban board */}
        <FeaturesShowcase />

        {/* Responsive tiered pricing cards with monthly/yearly toggle */}
        <Pricing onOpenWaitlist={handleOpenWaitlist} />

        {/* Double-column masonry testimonials + animated review carousel */}
        <Testimonials />

        {/* Call to Action summit banner */}
        <CallToAction
          onOpenWaitlist={() => handleOpenWaitlist()}
          onOpenDemo={handleOpenDemo}
        />
      </main>

      {/* Footer with giant interactive acoustic wave logo */}
      <Footer />

      {/* Accessible modal dialog for waitlist, demo, and sign in */}
      <WaitlistModal
        isOpen={isModalOpen}
        type={modalType}
        selectedPlan={selectedPlan}
        onClose={handleCloseModal}
      />
    </>
  );
}
