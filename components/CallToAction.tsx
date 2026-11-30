"use client";

import Image from "next/image";
import { sound } from "@/lib/audio";

interface CTAProps {
  onOpenWaitlist: () => void;
  onOpenDemo: () => void;
}

export function CallToAction({ onOpenWaitlist, onOpenDemo }: CTAProps) {
  return (
    <section className="pt-4 sm:pt-6 pb-12 sm:pb-16">
      <div className="mx-auto w-[min(900px,100%-48px)]">
        <div className="relative overflow-hidden rounded-3xl py-16 sm:py-20 px-6 sm:px-12 text-center shadow-2xl">
          {/* Alpine Background */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/peak.jpg"
              alt="Mountain summit at dusk"
              fill
              className="object-cover brightness-60"
              sizes="900px"
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
          </div>

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-xl">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-tight">
              Bring your team management into one place
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-white/80 max-w-md mx-auto">
              Manage users, roles, projects, and activity with a single, intuitive dashboard built to
              keep your team organized and in control.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  sound.play("click");
                  onOpenWaitlist();
                }}
                className="btn-shimmer rounded-full bg-[#141414] border border-white/20 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xl hover:bg-black"
              >
                Get Free Trial
              </button>
              <button
                onClick={() => {
                  sound.play("click");
                  onOpenDemo();
                }}
                className="btn-shimmer rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-semibold text-black shadow-xl hover:bg-white/90"
              >
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
