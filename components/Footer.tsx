"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Twitter, ArrowUp } from "lucide-react";
import confetti from "canvas-confetti";
import { sound } from "@/lib/audio";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const wordRef = useRef<HTMLDivElement>(null);

  // Track scroll progress for back-to-top ring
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
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.9 } });
    setSubscribed(true);
    setEmail("");
  };

  // Interactive piano wave on "Nexora" letters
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
        const lift = factor * -24;
        const rotate = (mouseX > spanCenter ? -1 : 1) * factor * 5;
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
      className="relative mx-2 sm:mx-3 mb-3 overflow-hidden rounded-[24px] sm:rounded-[32px] pt-16 sm:pt-20 text-white"
    >
      {/* Background Mountain Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Alps at dusk"
          fill
          className="object-cover object-bottom brightness-45 saturate-75"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0b] via-[#0c0b0b]/75 to-black/60" />
      </div>

      <div className="relative z-10 mx-auto w-[min(1200px,100%-48px)]">
        {/* Top Info Grid */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand & Newsletter */}
          <div className="max-w-sm">
            <h3 className="text-2xl font-semibold tracking-tight text-white">Nexora</h3>
            <p className="mt-2 text-xs sm:text-sm text-white/70">
              Manage users, roles, projects, and activity with a dashboard built to keep your team
              organized and in control.
            </p>

            {/* Social Links */}
            <div className="mt-4 flex gap-2">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Twitter, href: "#", label: "X (Twitter)" },
              ].map((s, i) => (
                <Link
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:bg-white hover:text-black"
                >
                  <s.icon className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>

            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="mt-5 flex gap-1.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email for updates..."
                className="flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white outline-none backdrop-blur placeholder:text-muted focus:border-white/40"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-white/90"
              >
                {subscribed ? "Joined!" : "Subscribe"}
              </button>
            </form>
          </div>

          {/* Links Columns */}
          <div className="flex gap-16 text-xs sm:text-sm">
            <div>
              <h4 className="font-semibold text-white mb-3">Quicklinks</h4>
              <ul className="space-y-2 text-white/70">
                {["Home", "Solutions", "Product", "Pricing", "Reviews"].map((item) => (
                  <li key={item}>
                    <Link href="#top" className="hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-3">Policy</h4>
              <ul className="space-y-2 text-white/70">
                {["Terms & conditions", "Privacy policy", "Cookie policy", "Returns & refund"].map(
                  (item) => (
                    <li key={item}>
                      <Link href="#" className="hover:text-white transition-colors">
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Serif Watermark "Nexora" with Interactive Piano Wave */}
        <div
          ref={wordRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="mt-12 sm:mt-16 flex justify-center overflow-hidden font-serif select-none cursor-default text-[clamp(64px,18vw,320px)] font-normal leading-[0.8] tracking-[-0.03em] text-white/90"
        >
          {letters.map((letter, idx) => (
            <motion.span
              key={idx}
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block transition-transform duration-200"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 py-5 text-xs text-white/60">
          <span>© {new Date().getFullYear()} Nexora. All rights reserved.</span>

          {/* Back to top button with SVG progress ring */}
          <Link
            href="#top"
            onClick={() => sound.play("click")}
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <div className="relative h-5 w-5">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="stroke-white/20"
                  strokeWidth="3.5"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="stroke-white"
                  strokeWidth="3.5"
                  strokeDasharray="100, 100"
                  style={{ strokeDashoffset: Math.max(0, 100 - scrollProgress * 100) }}
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
            </div>
            <span>Back to top ↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
