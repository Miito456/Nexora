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
    }, 6500);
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

  // Stats data
  const stats = [
    { value: "98%", label: "Customer satisfaction" },
    { value: "12k+", label: "Active members managed" },
    { value: "4.9/5", label: "Average rating" },
    { value: "35%", label: "Less admin time" },
  ];

  return (
    <section id="testimonials" className="relative py-20 sm:py-32">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        {/* Head */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end mb-14">
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-black">
              Testimonials
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-tight">
              Trusted by teams that get more done
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md md:justify-self-end">
            See how teams use our platform to manage users, streamline workflows, and keep everyone
            aligned in one place.
          </p>
        </div>

        {/* Testimonial Box with Dual Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl border border-white/10 bg-[#121111] overflow-hidden min-h-[500px]">
          {/* Left Carousel Panel */}
          <div className="flex flex-col justify-between p-8 sm:p-12">
            <div>
              <div className="flex items-center gap-1 text-white">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-white" />
                ))}
              </div>

              {/* Animated Quote */}
              <div className="mt-8 min-h-[160px]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={currentIdx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="text-xl sm:text-2xl md:text-3xl font-light leading-snug tracking-tight text-white"
                  >
                    "{current.quote}"
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>

            {/* Author Footer & Controls */}
            <div className="mt-8 flex items-end justify-between gap-4 pt-6 border-t border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <span
                    className="grid h-10 w-10 place-items-center rounded-full text-xs font-bold text-white shadow"
                    style={{
                      background: `linear-gradient(135deg, hsl(${current.hue} 65% 58%), hsl(${current.hue + 40} 55% 32%))`,
                    }}
                  >
                    {current.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <strong className="block text-sm font-semibold text-white">
                      {current.name}
                    </strong>
                    <span className="text-xs text-muted">{current.role}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        sound.play("click");
                        setCurrentIdx(i);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentIdx === i ? "w-5 bg-white" : "w-1.5 bg-white/30"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Scrolling Card Wall with Mountain Background */}
          <div className="relative hidden lg:block overflow-hidden h-full min-h-[460px]">
            <Image
              src="/images/flags.jpg"
              alt="Himalayan prayer flags over alpine landscape"
              fill
              className="object-cover brightness-75"
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

            {/* Vertical scrolling columns */}
            <div className="relative grid grid-cols-2 gap-3 p-4 h-full [mask-image:linear-gradient(180deg,transparent,black_15%,black_85%,transparent)]">
              {/* Col 1 Up */}
              <div className="flex flex-col gap-3 animate-col-up">
                {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      sound.play("click");
                      setCurrentIdx(idx % TESTIMONIALS.length);
                    }}
                    className="cursor-pointer rounded-xl bg-white p-4 text-black shadow-xl transition-transform hover:scale-105"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="grid h-6 w-6 place-items-center rounded-full text-[9px] font-bold text-white"
                        style={{
                          background: `linear-gradient(135deg, hsl(${t.hue} 65% 58%), hsl(${t.hue + 40} 55% 32%))`,
                        }}
                      >
                        {t.name.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <strong className="block text-xs font-semibold leading-none">
                          {t.name}
                        </strong>
                        <span className="text-[10px] text-gray-500">{t.role}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-800 line-clamp-3 leading-relaxed">
                      "{t.quote}"
                    </p>
                  </div>
                ))}
              </div>

              {/* Col 2 Down */}
              <div className="flex flex-col gap-3 animate-col-down">
                {[...TESTIMONIALS.slice(2), ...TESTIMONIALS, ...TESTIMONIALS.slice(0, 2)].map(
                  (t, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        sound.play("click");
                        setCurrentIdx((idx + 2) % TESTIMONIALS.length);
                      }}
                      className="cursor-pointer rounded-xl bg-white p-4 text-black shadow-xl transition-transform hover:scale-105"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className="grid h-6 w-6 place-items-center rounded-full text-[9px] font-bold text-white"
                          style={{
                            background: `linear-gradient(135deg, hsl(${t.hue} 65% 58%), hsl(${t.hue + 40} 55% 32%))`,
                          }}
                        >
                          {t.name.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <strong className="block text-xs font-semibold leading-none">
                            {t.name}
                          </strong>
                          <span className="text-[10px] text-gray-500">{t.role}</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-800 line-clamp-3 leading-relaxed">
                        "{t.quote}"
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pt-8 border-t border-white/10">
          {stats.map((stat, i) => (
            <div key={i}>
              <strong className="block text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white">
                {stat.value}
              </strong>
              <span className="text-xs sm:text-sm text-muted mt-1 block">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
