"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, ArrowRight, Zap, Flag, Star } from "lucide-react";
import confetti from "canvas-confetti";
import { sound } from "@/lib/audio";

interface PricingProps {
  onOpenWaitlist: (plan: string) => void;
}

export function Pricing({ onOpenWaitlist }: PricingProps) {
  const [isYearly, setIsYearly] = useState(false);

  const toggleBilling = () => {
    const nextState = !isYearly;
    setIsYearly(nextState);
    if (nextState) {
      sound.play("chime");
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    } else {
      sound.play("pop");
    }
  };

  const plans = [
    {
      name: "Basic Plan",
      desc: "Everything you need to get started",
      monthly: 10,
      yearly: 8,
      usersLabel: "Per User",
      icon: Zap,
      featured: false,
      features: [
        "Up to 5 users",
        "User management",
        "Role & permission control",
        "Email support",
      ],
    },
    {
      name: "Pro Plan",
      desc: "Advanced tools to manage and scale your team.",
      monthly: 25,
      yearly: 20,
      usersLabel: "25 Users",
      icon: Flag,
      featured: true,
      features: [
        "Up to 25 users",
        "Advanced role management",
        "Projects & task tracking",
        "To-do lists & task assignments",
        "Custom reports",
        "Priority support",
      ],
    },
    {
      name: "Enterprise Plan",
      desc: "Complete control and security for large teams.",
      monthly: 39,
      yearly: 31,
      usersLabel: "50 Users",
      icon: Star,
      featured: false,
      features: [
        "Unlimited users",
        "Everything in Team Pro",
        "Advanced security & controls",
        "SSO & security controls",
        "Audit logs",
        "Dedicated account manager",
        "24/7 priority support",
      ],
    },
  ];

  return (
    <section id="pricing" className="relative py-20 sm:py-32">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        {/* Head + Billing Toggle */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-black">
              Pricing & Plans
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-normal tracking-tight text-white leading-tight">
              Affordable Pricing Plans
            </h2>
            <p className="mt-2 text-sm text-muted max-w-md">
              Flexible, transparent pricing to support your team's productivity and growth at every
              stage.
            </p>
          </div>

          {/* Billing Switch */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-muted">
            <span
              onClick={toggleBilling}
              className={`cursor-pointer transition-colors ${!isYearly ? "text-white font-medium" : ""}`}
            >
              Billed Monthly
            </span>

            <button
              onClick={toggleBilling}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out ${
                isYearly ? "bg-white" : "bg-white/20"
              }`}
              role="switch"
              aria-checked={isYearly}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full shadow-lg ring-0 transition duration-300 ease-in-out ${
                  isYearly ? "translate-x-5 bg-black" : "translate-x-0 bg-white"
                }`}
              />
            </button>

            <span
              onClick={toggleBilling}
              className={`cursor-pointer transition-colors flex items-center gap-1.5 ${
                isYearly ? "text-white font-medium" : ""
              }`}
            >
              Billed yearly
              <span className="rounded-md bg-emerald/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald">
                -20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const price = isYearly ? plan.yearly : plan.monthly;
            const Icon = plan.icon;

            return (
              <motion.div
                key={plan.name}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-shadow duration-300 ${
                  plan.featured
                    ? "bg-[#fafafa] text-black shadow-2xl shadow-white/10 lg:-translate-y-3"
                    : "border border-white/10 bg-gradient-to-b from-[#141313] to-[#090808] text-white hover:border-white/30"
                }`}
              >
                {/* Recommendation Ribbon for Pro */}
                {plan.featured && (
                  <div className="absolute top-0 left-0 right-0 flex items-center justify-center gap-1.5 rounded-t-3xl bg-gradient-to-r from-[#c9c4bd] via-[#f0ede6] to-[#c9c4bd] py-1.5 text-[11px] font-semibold text-black tracking-wide">
                    <span>Our recommendation</span>
                    <Sparkles className="h-3 w-3" />
                  </div>
                )}

                <div>
                  <div
                    className={`grid h-10 w-10 place-items-center rounded-xl ${
                      plan.featured ? "bg-black/10 text-black mt-2" : "bg-white/10 text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">{plan.name}</h3>
                  <p className={`text-xs mt-1 ${plan.featured ? "text-black/70" : "text-muted"}`}>
                    {plan.desc}
                  </p>

                  {/* Price with Flip Animation */}
                  <div className="my-6 flex items-baseline gap-1.5">
                    <span className="text-2xl font-light">$</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={price}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="text-5xl font-semibold tracking-tight tabular-nums"
                      >
                        {price}
                      </motion.span>
                    </AnimatePresence>
                    <span
                      className={`ml-2 rounded px-2 py-0.5 text-[11px] font-medium ${
                        plan.featured ? "bg-black/10 text-black" : "bg-white/10 text-white"
                      }`}
                    >
                      {plan.usersLabel}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <span
                          className={`grid h-4 w-4 place-items-center rounded ${
                            plan.featured ? "bg-black text-white" : "bg-white text-black"
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span className={plan.featured ? "text-black/90" : "text-white/80"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    onClick={() => {
                      sound.play("click");
                      onOpenWaitlist(plan.name);
                    }}
                    className={`btn-shimmer flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs sm:text-sm font-semibold transition-all ${
                      plan.featured
                        ? "bg-[#111] text-white hover:bg-black"
                        : "bg-[#f5f4f2] text-[#0c0b0b] hover:bg-white"
                    }`}
                  >
                    Get Started <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <p
                    className={`mt-2.5 text-center text-[11px] ${
                      plan.featured ? "text-black/60" : "text-muted"
                    }`}
                  >
                    Renews automatically. Cancel anytime.
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
