"use client";

import Image from "next/image";
import { sound } from "@/lib/audio";

interface CTAProps {
  onOpenWaitlist: () => void;
  onOpenDemo: () => void;
}

export function CallToAction({ onOpenWaitlist, onOpenDemo }: CTAProps) {
  return (
    <section id="demo" className="py-16 sm:py-24">
      <div className="mx-auto w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)]">
        <div className="relative overflow-hidden rounded-[4px] border border-line-bright px-6 py-12 sm:px-12 sm:py-16">
          {/* Alpine Photo Background (No backdrop-blur) */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/peak.jpg"
              alt="Mountain summit at dusk"
              fill
              className="object-cover brightness-50"
              sizes="1240px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-canvas/95 via-canvas/85 to-canvas/65" />
          </div>

          {/* Asymmetric Horizontal Split Content */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-ink leading-[1.04]">
                Move your roster off spreadsheets this week.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-ink-secondary max-w-xl leading-relaxed">
                Start with a clean directory, import your current team in minutes, and keep every
                permission change recorded in one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  sound.play("click");
                  onOpenWaitlist();
                }}
                className="rounded-[3px] bg-paper px-6 py-3 text-sm font-semibold text-paper-ink transition-colors hover:bg-copper-soft"
              >
                Request workspace access →
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.play("click");
                  onOpenDemo();
                }}
                className="rounded-[3px] border border-line-bright bg-canvas px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-copper hover:text-copper-soft"
              >
                Schedule walkthrough
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
