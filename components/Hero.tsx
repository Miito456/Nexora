"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, ArrowRight, Zap, Check } from "lucide-react";
import { sound } from "@/lib/audio";

interface HeroProps {
  onOpenWaitlist: () => void;
}

export function Hero({ onOpenWaitlist }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(0);

  // Parallax scroll transforms
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 180]);
  const contentY = useTransform(scrollY, [0, 800], [0, 120]);
  const contentOpacity = useTransform(scrollY, [0, 600], [1, 0.1]);

  // Number counter ticker
  useEffect(() => {
    let start = 0;
    const target = 2480;
    const duration = 2000;
    const startTime = performance.now();

    const animateTicker = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(target * easeOut));
      if (progress < 1) requestAnimationFrame(animateTicker);
    };

    const timer = setTimeout(() => requestAnimationFrame(animateTicker), 600);
    return () => clearTimeout(timer);
  }, []);

  // 2D alpine floating particles on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    const count = Math.round((w * h) / 16000);
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.3,
      vx: Math.random() * 0.3 - 0.1,
      vy: Math.random() * 0.35 + 0.08,
      o: Math.random() * 0.5 + 0.15,
      t: Math.random() * Math.PI * 2,
    }));

    let mouseX = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
    };
    window.addEventListener("mousemove", onMouseMove);

    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.t += 0.01;
        p.x += p.vx + Math.sin(p.t) * 0.15 + mouseX;
        p.y += p.vy;
        if (p.y > h) {
          p.y = -5;
          p.x = Math.random() * w;
        }
        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.o})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const headline = "Everything your team, in one place";

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative mx-2 sm:mx-3 mt-3 flex min-h-[640px] max-h-[1000px] h-[calc(100vh-24px)] items-start justify-center overflow-hidden rounded-[24px] sm:rounded-[32px] pt-24 sm:pt-32"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-[-6%] z-0">
        <Image
          src="/images/hero.jpg"
          alt="Alpine mountain sunrise"
          fill
          priority
          className="object-cover brightness-95"
          sizes="100vw"
        />
        {/* Soft atmospheric gradient shades */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0c0b0b]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,0,0,0.2),transparent_70%)]" />
      </motion.div>

      {/* Floating Canvas Particles */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

      {/* Hero Center Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-4 text-center"
      >
        {/* Top Tag Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="#how"
            className="group mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] uppercase tracking-wider text-white/90 backdrop-blur-md transition-all hover:bg-white/20"
          >
            <span>See the bigger picture</span>
            <span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-white">
              <Sparkles className="h-3 w-3 text-accent animate-pulse" /> Nexora
            </span>
          </Link>
        </motion.div>

        {/* Animated Split-Words Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white drop-shadow-md">
          {headline.split(",").map((line, idx) => (
            <span key={idx} className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "110%", rotate: 2 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + idx * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {line}
                {idx === 0 ? "," : ""}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-5 max-w-md text-sm sm:text-base text-white/80"
        >
          Manage members, permissions, activity, and account states without jumping between screens.
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-7 flex items-center gap-3"
        >
          <button
            onClick={() => {
              sound.play("click");
              onOpenWaitlist();
            }}
            className="btn-shimmer flex items-center gap-2 rounded-full bg-[#f5f4f2] px-6 py-3 text-sm font-semibold text-[#0c0b0b] shadow-xl shadow-black/40 hover:scale-105"
          >
            Join waitlist
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Waitlist Social Proof Counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-white/80"
        >
          <div className="flex -space-x-2">
            {[
              { label: "LK", hue: 20 },
              { label: "EP", hue: 200 },
              { label: "MO", hue: 320 },
              { label: "RJ", hue: 140 },
            ].map((av, i) => (
              <span
                key={i}
                className="grid h-7 w-7 place-items-center rounded-full border-2 border-black/60 text-[10px] font-bold text-white shadow-sm"
                style={{
                  background: `linear-gradient(135deg, hsl(${av.hue} 65% 58%), hsl(${av.hue + 40} 55% 32%))`,
                }}
              >
                {av.label}
              </span>
            ))}
          </div>
          <p>
            <strong className="text-white font-semibold tabular-nums">
              {count.toLocaleString()}
            </strong>
            + teams already on the waitlist
          </p>
        </motion.div>
      </motion.div>

      {/* Floating 3D Micro-widgets (Left & Right) */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.95 }}
        className="hero__float hero__float--left hidden xl:flex absolute left-[3.5%] top-[42%] z-20 items-center gap-3 rounded-2xl border border-white/15 bg-[#161515]/75 px-4 py-2.5 backdrop-blur-xl shadow-2xl transition-transform hover:scale-105 cursor-default"
      >
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent/20 text-accent">
          <Zap className="h-4 w-4" />
        </div>
        <div className="text-left">
          <strong className="block text-xs font-semibold text-white leading-tight">
            +42% Efficiency
          </strong>
          <span className="text-[11px] text-muted">Automated team sync</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.05 }}
        className="hero__float hero__float--right hidden xl:flex absolute right-[3.5%] top-[50%] z-20 items-center gap-3 rounded-2xl border border-white/15 bg-[#161515]/75 px-4 py-2.5 backdrop-blur-xl shadow-2xl transition-transform hover:scale-105 cursor-default"
      >
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald/20 text-emerald">
          <Check className="h-4 w-4" />
        </div>
        <div className="text-left">
          <strong className="block text-xs font-semibold text-white leading-tight">
            14 Deals Won
          </strong>
          <span className="text-[11px] text-muted">$118k closed this week</span>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <Link
        href="#logos"
        aria-label="Scroll to content"
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex h-10 w-6 items-start justify-center rounded-full border border-white/40 p-1.5 transition-colors hover:border-white"
      >
        <motion.span
          animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-2 w-1 rounded-full bg-white"
        />
      </Link>
    </section>
  );
}
