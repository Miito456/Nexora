"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { sound } from "@/lib/audio";
import { USERS } from "@/lib/data";

interface HeroProps {
  onOpenWaitlist: () => void;
}

export function Hero({ onOpenWaitlist }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [heroRoles, setHeroRoles] = useState<Record<number, "Admin" | "Editor" | "Viewer">>({
    0: "Admin",
    1: "Admin",
    2: "Editor",
    3: "Editor",
  });

  // Subtle 2D alpine snowfall particles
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

    const particleCount = Math.round((w * h) / 20000);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      vx: Math.random() * 0.25 - 0.1,
      vy: Math.random() * 0.3 + 0.08,
      o: Math.random() * 0.4 + 0.15,
      t: Math.random() * Math.PI * 2,
    }));

    let mouseX = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.45;
    };
    window.addEventListener("mousemove", onMouseMove);

    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.t += 0.01;
        p.x += p.vx + Math.sin(p.t) * 0.12 + mouseX;
        p.y += p.vy;
        if (p.y > h) {
          p.y = -5;
          p.x = Math.random() * w;
        }
        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244,241,234,${p.o})`;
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

  const cycleRole = (id: number) => {
    sound.play("click");
    const order: Array<"Admin" | "Editor" | "Viewer"> = ["Admin", "Editor", "Viewer"];
    setHeroRoles((prev) => {
      const current = prev[id] || "Editor";
      const next = order[(order.indexOf(current) + 1) % order.length];
      return { ...prev, [id]: next };
    });
  };

  const previewMembers = USERS.slice(0, 4);

  return (
    <section
      id="hero"
      className="relative flex min-h-[680px] items-end overflow-hidden border-b border-line pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Full-bleed Alpine Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Alpine mountain ridge at sunrise"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* High-contrast atmospheric scrim for effortless readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-canvas/95 via-canvas/80 to-canvas/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/60" />
      </div>

      {/* Subtle Canvas Particles */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

      {/* Asymmetric Left-Aligned Editorial Layout + Immediate Product Preview */}
      <div className="relative z-20 mx-auto grid w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)] grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-end">
        {/* Left Column: Editorial Headline & Direct Actions */}
        <div className="text-left">
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[82px] font-normal leading-[0.98] tracking-[-0.02em] text-ink">
            Every member, role,
            <br />
            and deal on <span className="italic text-copper-soft">one ledger</span>.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-secondary">
            Nexora replaces scattered spreadsheets and permission tickets with a single operational
            directory. Onboard teammates, change access levels, and track active deals without
            switching screens.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                sound.play("click");
                onOpenWaitlist();
              }}
              className="rounded-[3px] bg-paper px-6 py-3 text-sm font-semibold text-paper-ink transition-colors hover:bg-copper-soft"
            >
              Request workspace access →
            </button>
            <Link
              href="#workspace"
              onClick={() => sound.play("click")}
              className="border-b border-ink-secondary pb-1 text-sm font-medium text-ink transition-colors hover:border-copper-soft hover:text-copper-soft"
            >
              Try the interactive console ↓
            </Link>
          </div>
        </div>

        {/* Right Column: Live Product Preview Right Above the Fold */}
        <div className="w-full rounded-[4px] border border-line-bright bg-surface shadow-2xl">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-moss" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-ink">
                Directory Snapshot
              </span>
            </div>
            <span className="font-mono text-xs text-ink-muted">Click a role to test</span>
          </div>

          <div className="divide-y divide-line">
            {previewMembers.map((member) => {
              const role = heroRoles[member.id] || member.role;
              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-[2px] border border-line-bright font-mono text-[11px] font-medium text-ink"
                      style={{ backgroundColor: member.tone }}
                    >
                      {member.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-ink truncate">{member.name}</p>
                      <p className="text-xs text-ink-muted truncate">{member.email}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => cycleRole(member.id)}
                    className={`shrink-0 rounded-[2px] border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      role === "Admin"
                        ? "border-copper bg-copper text-paper-ink"
                        : "border-line-bright bg-surface-raised text-ink hover:border-ink-muted"
                    }`}
                  >
                    {role}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-line bg-canvas-subtle px-4 py-2.5 font-mono text-[11px] text-ink-secondary">
            <span>{USERS.length} seats provisioned</span>
            <span>Audit log synced</span>
          </div>
        </div>
      </div>
    </section>
  );
}
