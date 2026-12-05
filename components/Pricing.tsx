"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#d97736", "#eb9e68", "#f4f1ea", "#b8b1a6"],
      });
    } else {
      sound.play("pop");
    }
  };

  const plans = [
    {
      code: "01 / STARTER",
      name: "Basic Plan",
      desc: "Core directory and access controls for small founding teams.",
      monthly: 10,
      yearly: 8,
      usersLabel: "per seat",
      featured: false,
      features: [
        "Up to 5 seats",
        "Member directory and invites",
        "Role and permission control",
        "Email support",
      ],
    },
    {
      code: "02 / RECOMMENDED",
      name: "Pro Plan",
      desc: "Full pipeline, task tracking, and role matrices for growing operations.",
      monthly: 25,
      yearly: 20,
      usersLabel: "up to 25 seats",
      featured: true,
      features: [
        "Up to 25 seats",
        "Granular role management",
        "Deals pipeline and stage totals",
        "Task lists per member",
        "Activity history exports",
        "Priority support",
      ],
    },
    {
      code: "03 / ORGANIZATION",
      name: "Enterprise Plan",
      desc: "Audit trails, SSO, and dedicated onboarding for larger rosters.",
      monthly: 39,
      yearly: 31,
      usersLabel: "50+ seats",
      featured: false,
      features: [
        "Unlimited seats",
        "Everything in Pro Plan",
        "SAML SSO and enforced 2FA",
        "Immutable audit logs",
        "Dedicated account manager",
        "24/7 priority response",
      ],
    },
  ];

  return (
    <section id="pricing" className="relative border-b border-line py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)]">
        {/* Head + Billing Toggle (No eyebrow pill) */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] font-normal tracking-tight text-ink leading-[1.04]">
              Predictable seat pricing as headcount grows.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary max-w-lg leading-relaxed">
              Every tier includes member directory sync and instant access revocation. Switch
              between monthly and annual billing anytime.
            </p>
          </div>

          {/* Billing Switch */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-ink-secondary">
            <button
              type="button"
              onClick={toggleBilling}
              className={`transition-colors ${!isYearly ? "text-ink font-medium" : "text-ink-muted"}`}
            >
              Monthly
            </button>

            <button
              type="button"
              onClick={toggleBilling}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-[2px] border transition-colors ${
                isYearly ? "border-copper bg-copper" : "border-line-bright bg-surface"
              }`}
              role="switch"
              aria-checked={isYearly}
              aria-label="Toggle yearly billing"
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-[1px] transition-transform ${
                  isYearly ? "translate-x-5 bg-paper-ink" : "translate-x-0 bg-ink"
                }`}
              />
            </button>

            <button
              type="button"
              onClick={toggleBilling}
              className={`flex items-center gap-1.5 transition-colors ${
                isYearly ? "text-ink font-medium" : "text-ink-muted"
              }`}
            >
              Yearly
              <span className="rounded-[2px] border border-line-bright bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium text-moss">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Tiers Grid (Sharp architectural cards, no boxed Lucide icons) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => {
            const price = isYearly ? plan.yearly : plan.monthly;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col justify-between rounded-[4px] p-7 sm:p-8 ${
                  plan.featured
                    ? "bg-paper text-paper-ink border-t-4 border-copper"
                    : "border border-line-bright bg-surface text-ink"
                }`}
              >
                <div>
                  <span
                    className={`font-mono text-xs tracking-wider uppercase ${
                      plan.featured ? "text-copper-deep font-medium" : "text-copper-soft"
                    }`}
                  >
                    {plan.code}
                  </span>

                  <h3 className="mt-3 font-display text-3xl font-normal tracking-tight">
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      plan.featured ? "text-paper-muted" : "text-ink-secondary"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  {/* Price with clean numeric flip */}
                  <div className="my-7 flex items-baseline gap-1.5 border-y border-current/15 py-5">
                    <span className="text-xl font-mono">$</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={price}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="font-display text-6xl font-normal tracking-tight tabular-nums leading-none"
                      >
                        {price}
                      </motion.span>
                    </AnimatePresence>
                    <span
                      className={`ml-2 font-mono text-xs ${
                        plan.featured ? "text-paper-muted" : "text-ink-muted"
                      }`}
                    >
                      / mo · {plan.usersLabel}
                    </span>
                  </div>

                  {/* Feature List (Clean typographic square bullets, no Lucide SVGs) */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 ${
                            plan.featured ? "bg-copper-deep" : "bg-copper"
                          }`}
                          aria-hidden="true"
                        />
                        <span className={plan.featured ? "text-paper-ink" : "text-ink-secondary"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      sound.play("click");
                      onOpenWaitlist(plan.name);
                    }}
                    className={`flex w-full items-center justify-center gap-2 rounded-[3px] py-3 text-sm font-semibold transition-colors ${
                      plan.featured
                        ? "bg-canvas text-ink hover:bg-surface-raised"
                        : "bg-paper text-paper-ink hover:bg-copper-soft"
                    }`}
                  >
                    Start with {plan.name.replace(" Plan", "")} <span aria-hidden="true">→</span>
                  </button>
                  <p
                    className={`mt-3 text-center text-xs ${
                      plan.featured ? "text-paper-muted" : "text-ink-muted"
                    }`}
                  >
                    Renews automatically. Cancel anytime.
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
