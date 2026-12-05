"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { sound } from "@/lib/audio";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);

  // Auto carousel rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    sound.play("click");
    setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    sound.play("click");
    setCurrentIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIdx];

  return (
    <section id="testimonials" className="relative py-10 sm:py-14 md:py-16">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-end mb-6 sm:mb-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-0.5 text-[11px] font-medium text-black">
              Testimonials
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-white leading-tight">
              Trusted by teams that get more done
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted max-w-md md:justify-self-end">
            See how teams use our platform to manage users, streamline workflows, and keep everyone
            aligned in one place.
          </p>
        </div>

        {/* Compact Delimited Testimonial Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl sm:rounded-3xl border border-white/10 bg-[#121111] overflow-hidden lg:h-[370px] shadow-2xl">
          {/* Left Featured Carousel Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 h-full bg-[#121111]/90">
            <div>
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-white">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-white" />
                ))}
              </div>

              {/* Animated Quote */}
              <div className="mt-5 sm:mt-6 min-h-[110px] sm:min-h-[130px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={currentIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="text-base sm:text-lg md:text-xl font-light leading-snug tracking-tight text-white/95"
                  >
                    "{current.quote}"
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>

            {/* Author Footer & Compact Carousel Controls */}
            <div className="mt-4 sm:mt-6 flex items-center justify-between gap-4 pt-4 border-t border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3"
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white shadow"
                    style={{
                      background: `linear-gradient(135deg, hsl(${current.hue} 65% 58%), hsl(${current.hue + 40} 55% 32%))`,
                    }}
                  >
                    {current.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <strong className="block text-xs sm:text-sm font-semibold text-white leading-tight">
                      {current.name}
                    </strong>
                    <span className="text-[11px] text-muted">{current.role}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-1 px-1.5">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        sound.play("click");
                        setCurrentIdx(i);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentIdx === i ? "w-4 bg-white" : "w-1.5 bg-white/30"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Delimited Scrolling Card Wall with Mountain Background */}
          <div className="lg:col-span-6 relative hidden lg:block overflow-hidden h-[370px]">
            <Image
              src="/images/flags.jpg"
              alt="Himalayan prayer flags over alpine landscape"
              fill
              className="object-cover brightness-70"
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />

            {/* Vertical scrolling columns with top/bottom fade mask */}
            <div className="relative grid grid-cols-2 gap-2.5 p-3.5 h-full [mask-image:linear-gradient(180deg,transparent,black_14%,black_86%,transparent)]">
              {/* Col 1 Up */}
              <div className="flex flex-col gap-2.5 animate-col-up">
                {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      sound.play("click");
                      setCurrentIdx(idx % TESTIMONIALS.length);
                    }}
                    className="cursor-pointer rounded-xl bg-white p-3 text-black shadow-lg transition-transform hover:scale-102"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[8.5px] font-bold text-white"
                        style={{
                          background: `linear-gradient(135deg, hsl(${t.hue} 65% 58%), hsl(${t.hue + 40} 55% 32%))`,
                        }}
                      >
                        {t.name.slice(0, 2).toUpperCase()}
                      </span>
                      <div className="overflow-hidden">
                        <strong className="block text-[11px] font-semibold leading-none truncate">
                          {t.name}
                        </strong>
                        <span className="text-[9.5px] text-gray-500 leading-tight block truncate">
                          {t.role}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10.5px] text-gray-800 line-clamp-3 leading-snug">
                      "{t.quote}"
                    </p>
                  </div>
                ))}
              </div>

              {/* Col 2 Down */}
              <div className="flex flex-col gap-2.5 animate-col-down">
                {[...TESTIMONIALS.slice(2), ...TESTIMONIALS, ...TESTIMONIALS.slice(0, 2)].map(
                  (t, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        sound.play("click");
                        setCurrentIdx((idx + 2) % TESTIMONIALS.length);
                      }}
                      className="cursor-pointer rounded-xl bg-white p-3 text-black shadow-lg transition-transform hover:scale-102"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[8.5px] font-bold text-white"
                          style={{
                            background: `linear-gradient(135deg, hsl(${t.hue} 65% 58%), hsl(${t.hue + 40} 55% 32%))`,
                          }}
                        >
                          {t.name.slice(0, 2).toUpperCase()}
                        </span>
                        <div className="overflow-hidden">
                          <strong className="block text-[11px] font-semibold leading-none truncate">
                            {t.name}
                          </strong>
                          <span className="text-[9.5px] text-gray-500 leading-tight block truncate">
                            {t.role}
                          </span>
                        </div>
                      </div>
                      <p className="text-[10.5px] text-gray-800 line-clamp-3 leading-snug">
                        "{t.quote}"
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
