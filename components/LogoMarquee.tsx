"use client";

import { motion } from "framer-motion";

export function LogoMarquee() {
  const logos = [
    { label: "FACULTY", className: "font-light tracking-[0.16em]" },
    { label: "Synthflow", icon: "square" },
    { label: "dm psychology", icon: "circle" },
    { label: "Strise+", className: "font-serif italic text-2xl" },
    { label: "SHOOK", className: "font-extrabold italic tracking-wider" },
    { label: "Shuttle Cloud", icon: "ring" },
    { label: "Zero", icon: "bolt", className: "font-bold" },
  ];

  return (
    <section id="logos" className="py-10 overflow-hidden">
      <div className="relative mx-auto w-full [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 py-3 hover:[animation-play-state:paused]">
          {[...logos, ...logos, ...logos].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 text-base sm:text-lg text-white/50 transition-all duration-300 hover:text-white hover:-translate-y-0.5 cursor-default select-none"
            >
              {item.icon === "square" && (
                <span className="h-3 w-3 rotate-45 rounded-[2px] bg-current" />
              )}
              {item.icon === "circle" && (
                <span className="h-3 w-3 rounded-full bg-current" />
              )}
              {item.icon === "ring" && (
                <span className="h-3.5 w-3.5 rounded-full border-2 border-current" />
              )}
              {item.icon === "bolt" && (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              )}
              <span className={item.className || "font-medium"}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
