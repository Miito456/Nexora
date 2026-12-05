"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import confetti from "canvas-confetti";
import { sound } from "@/lib/audio";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(window.scrollY / docHeight);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    sound.play("chime");
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.9 },
      colors: ["#d97736", "#eb9e68", "#f4f1ea", "#b8b1a6"],
    });
    setSubscribed(true);
    setEmail("");
  };

  // Interactive hover piano wave on "Nexora" letters (no scroll fade-in)
  const letters = ["N", "e", "x", "o", "r", "a"];
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const word = wordRef.current;
    if (!word) return;
    const spans = word.querySelectorAll("span");
    const mouseX = e.clientX;

    spans.forEach((span) => {
      const rect = span.getBoundingClientRect();
      const spanCenter = rect.left + rect.width / 2;
      const dist = Math.abs(mouseX - spanCenter);
      const maxDist = 180;
      if (dist < maxDist) {
        const factor = 1 - dist / maxDist;
        const lift = factor * -20;
        const rotate = (mouseX > spanCenter ? -1 : 1) * factor * 4;
        span.style.transform = `translateY(${lift}px) rotate(${rotate}deg)`;
      } else {
        span.style.transform = "";
      }
    });
  };

  const handleMouseLeave = () => {
    const word = wordRef.current;
    if (!word) return;
    word.querySelectorAll("span").forEach((span) => {
      span.style.transform = "";
    });
  };

  return (
    <footer
      id="footer"
      className="relative border-t border-line pt-16 sm:pt-20 text-ink overflow-hidden"
    >
      {/* Background Mountain Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Alpine ridge at dusk"
          fill
          className="object-cover object-bottom brightness-35 saturate-75"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/85 to-canvas/75" />
      </div>

      <div className="relative z-10 mx-auto w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)]">
        {/* Top Info Grid */}
        <div className="flex flex-col md:flex-row justify-between gap-12">
          {/* Brand & Newsletter */}
          <div className="max-w-sm">
            <h3 className="font-display text-3xl font-normal tracking-tight text-ink">Nexora</h3>
            <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
              Team directory, role management, and deal pipeline built for operators who prefer
              clarity over extra tabs.
            </p>

            {/* Real External / Contact Links (zero href="#") */}
            <div className="mt-4 flex items-center gap-4 text-xs font-mono">
              <a
                href="https://github.com/Miito456/Nexora"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary underline underline-offset-4 hover:text-copper-soft transition-colors"
              >
                GitHub
              </a>
              <a
                href="mailto:hello@nexora.io"
                className="text-ink-secondary underline underline-offset-4 hover:text-copper-soft transition-colors"
              >
                hello@nexora.io
              </a>
            </div>

            {/* Newsletter Form (No backdrop-blur) */}
            <form onSubmit={handleSubscribe} className="mt-5 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email for release notes"
                aria-label="Work email for release notes"
                className="flex-1 rounded-[3px] border border-line-bright bg-surface px-3.5 py-2 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-copper"
              />
              <button
                type="submit"
                className="rounded-[3px] bg-paper px-4 py-2 text-xs font-semibold text-paper-ink hover:bg-copper-soft transition-colors"
              >
                {subscribed ? "Subscribed" : "Subscribe"}
              </button>
            </form>
          </div>

          {/* Links Columns (Every link points to a real section or real page) */}
          <div className="flex gap-16 text-sm">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-ink mb-3.5">
                Sections
              </h4>
              <ul className="space-y-2.5 text-ink-secondary">
                <li>
                  <Link href="#top" className="hover:text-ink transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="#workflow" className="hover:text-ink transition-colors">
                    Workflow
                  </Link>
                </li>
                <li>
                  <Link href="#workspace" className="hover:text-ink transition-colors">
                    Live Workspace
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-ink transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-ink mb-3.5">
                Legal & Source
              </h4>
              <ul className="space-y-2.5 text-ink-secondary">
                <li>
                  <Link href="/terms" className="hover:text-ink transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-ink transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/Miito456/Nexora"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink transition-colors"
                  >
                    Source Repository
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Serif Watermark "Nexora" with Interactive Hover Wave (No whileInView scroll fade) */}
        <div
          ref={wordRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="mt-12 sm:mt-16 flex justify-center overflow-hidden font-display select-none cursor-default text-[clamp(64px,18vw,300px)] font-normal leading-[0.82] tracking-[-0.03em] text-ink"
        >
          {letters.map((letter, idx) => (
            <span
              key={idx}
              className="inline-block transition-transform duration-200"
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-line py-5 text-xs text-ink-secondary">
          <span>© {new Date().getFullYear()} Nexora. All rights reserved.</span>

          <Link
            href="#top"
            onClick={() => sound.play("click")}
            className="flex items-center gap-2 text-ink-secondary hover:text-ink transition-colors"
          >
            <div className="relative h-5 w-5">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <path
                  className="stroke-line-bright"
                  strokeWidth="3.5"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="stroke-copper-soft"
                  strokeWidth="3.5"
                  strokeDasharray="100, 100"
                  style={{ strokeDashoffset: Math.max(0, 100 - scrollProgress * 100) }}
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
            </div>
            <span className="font-mono">Back to top ↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
