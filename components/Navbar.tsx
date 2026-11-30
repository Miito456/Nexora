"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Menu, X, ArrowRight } from "lucide-react";
import { sound } from "@/lib/audio";

interface NavbarProps {
  onOpenWaitlist: (plan?: string) => void;
  onOpenLogin: () => void;
}

export function Navbar({ onOpenWaitlist, onOpenLogin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [soundActive, setSoundActive] = useState(false);

  useEffect(() => {
    setSoundActive(sound.isEnabled());

    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 40);

      if (currentScrollY > lastScrollY && currentScrollY > 400 && !isMobileMenuOpen) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY = currentScrollY;

      // Section tracker
      const sections = ["hero", "how", "product", "pricing", "testimonials", "footer"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  const toggleSound = () => {
    const state = sound.toggle();
    setSoundActive(state);
  };

  const navLinks = [
    { label: "Product", href: "#product", id: "product" },
    { label: "Solutions", href: "#how", id: "how" },
    { label: "Pricing", href: "#pricing", id: "pricing" },
    { label: "Blog", href: "#testimonials", id: "testimonials" },
    { label: "Company", href: "#footer", id: "footer" },
  ];

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-3 z-50 transition-all duration-500 ${
          isHidden ? "-translate-y-28" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto flex w-[min(1280px,100%-24px)] items-center justify-between rounded-full px-5 py-2.5 transition-all duration-400 ${
            isScrolled
              ? "glass-nav shadow-2xl shadow-black/60"
              : "bg-transparent border border-transparent"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="#top"
            className="group flex items-center gap-2 text-white transition-transform duration-300 hover:scale-105"
            onClick={() => sound.play("click")}
          >
            <svg
              className="h-7 w-7 transition-transform duration-500 group-hover:-rotate-12"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M8 23V9l8 8 8-8v14"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="25" r="1.8" fill="currentColor" />
            </svg>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="relative hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => sound.play("click")}
                  className={`relative px-4 py-1.5 text-[13.5px] transition-colors ${
                    isActive ? "text-white font-medium" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 z-[-1] rounded-full bg-white/10 backdrop-blur-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Sound Toggle Button */}
            <button
              onClick={toggleSound}
              className={`grid h-8 w-8 place-items-center rounded-full border transition-all duration-300 ${
                soundActive
                  ? "border-white/50 bg-white/15 text-white"
                  : "border-white/10 bg-white/5 text-white/50 hover:text-white hover:border-white/30"
              }`}
              title={`Sound effects: ${soundActive ? "On" : "Off"}`}
              aria-label="Toggle sound effects"
            >
              {soundActive ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              onClick={() => {
                sound.play("click");
                onOpenLogin();
              }}
              className="hidden sm:inline-block text-[13.5px] text-white/80 transition-colors hover:text-white"
            >
              Log in
            </button>

            <button
              onClick={() => {
                sound.play("click");
                onOpenWaitlist();
              }}
              className="btn-shimmer hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#f5f4f2] px-4 py-2 text-[13px] font-medium text-[#0c0b0b] shadow-lg shadow-white/10 hover:shadow-white/25"
            >
              Join waitlist
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => {
                sound.play("pop");
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white md:hidden"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 30px) 30px)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 30px) 30px)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 30px) 30px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[#0c0b0b]/95 px-8 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => {
                      sound.play("click");
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-4xl font-light tracking-tight text-white hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 flex flex-col gap-3"
              >
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenWaitlist();
                  }}
                  className="w-full rounded-full bg-[#f5f4f2] py-3 text-center text-sm font-semibold text-[#0c0b0b]"
                >
                  Join waitlist
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full rounded-full border border-white/20 py-3 text-center text-sm font-medium text-white"
                >
                  Log in
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
