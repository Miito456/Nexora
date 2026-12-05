"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { sound } from "@/lib/audio";
import { SoundOnIcon, SoundOffIcon, MenuIcon, CloseIcon } from "@/components/Icons";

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

      const sections = ["hero", "workflow", "workspace", "pricing", "footer"];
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
    { label: "Workflow", href: "#workflow", id: "workflow" },
    { label: "Workspace", href: "#workspace", id: "workspace" },
    { label: "Pricing", href: "#pricing", id: "pricing" },
    { label: "Contact", href: "#footer", id: "footer" },
  ];

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-transform duration-300 ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        } ${isScrolled ? "nav-header-blur" : "bg-transparent border-b border-transparent"}`}
      >
        <div className="mx-auto flex w-[min(1240px,100%-32px)] items-center justify-between py-3.5">
          {/* Brand Logo */}
          <Link
            href="#top"
            className="group flex items-center gap-2.5 text-ink"
            onClick={() => sound.play("click")}
          >
            <svg className="h-6 w-6 text-ink" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M7 24V8l9 9 9-9v16"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
            <span className="font-display text-2xl tracking-tight text-ink">Nexora</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="relative hidden md:flex items-center gap-1" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => sound.play("click")}
                  className={`relative px-3.5 py-1.5 text-sm transition-colors ${
                    isActive ? "text-ink font-medium" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-copper"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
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
              className={`grid h-8 w-8 place-items-center rounded-[3px] border transition-colors ${
                soundActive
                  ? "border-copper bg-surface text-ink"
                  : "border-line-bright bg-canvas-subtle text-ink-secondary hover:text-ink"
              }`}
              title={`Sound effects: ${soundActive ? "On" : "Off"}`}
              aria-label="Toggle sound effects"
            >
              {soundActive ? <SoundOnIcon className="h-4 w-4" /> : <SoundOffIcon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => {
                sound.play("click");
                onOpenLogin();
              }}
              className="hidden sm:inline-block px-2 py-1 text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              Log in
            </button>

            <button
              onClick={() => {
                sound.play("click");
                onOpenWaitlist();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-[3px] bg-paper px-4 py-2 text-sm font-semibold text-paper-ink transition-colors hover:bg-copper-soft"
            >
              <span>Request access</span>
              <span aria-hidden="true">→</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => {
                sound.play("pop");
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="grid h-9 w-9 place-items-center rounded-[3px] border border-line-bright bg-surface text-ink md:hidden"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu (Solid opaque surface, no glassmorphism) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-canvas px-8 md:hidden"
          >
            <div className="flex flex-col gap-5 border-t border-line pt-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    sound.play("click");
                    setIsMobileMenuOpen(false);
                  }}
                  className="font-display text-4xl font-normal tracking-tight text-ink hover:text-copper-soft"
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenWaitlist();
                  }}
                  className="w-full rounded-[3px] bg-paper py-3 text-center text-sm font-semibold text-paper-ink"
                >
                  Request access
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full rounded-[3px] border border-line-bright py-3 text-center text-sm font-medium text-ink"
                >
                  Log in
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
