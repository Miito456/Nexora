"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { FeaturesShowcase } from "@/components/FeaturesShowcase";
import { Pricing } from "@/components/Pricing";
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
      <CustomCursor />

      <Navbar
        onOpenWaitlist={handleOpenWaitlist}
        onOpenLogin={handleOpenLogin}
      />

      <main id="top" className="relative flex min-h-screen flex-col overflow-x-hidden">
        <Hero onOpenWaitlist={() => handleOpenWaitlist()} />

        <HowItWorks onOpenWaitlist={() => handleOpenWaitlist()} />

        <FeaturesShowcase />

        <Pricing onOpenWaitlist={handleOpenWaitlist} />

        <CallToAction
          onOpenWaitlist={() => handleOpenWaitlist()}
          onOpenDemo={handleOpenDemo}
        />
      </main>

      <Footer />

      <WaitlistModal
        isOpen={isModalOpen}
        type={modalType}
        selectedPlan={selectedPlan}
        onClose={handleCloseModal}
      />
    </>
  );
}
