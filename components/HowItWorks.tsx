"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Lock, BarChart3, MoreHorizontal, ArrowRight, User } from "lucide-react";
import { sound } from "@/lib/audio";
import { USERS } from "@/lib/data";

interface HowItWorksProps {
  onOpenWaitlist: () => void;
}

export function HowItWorks({ onOpenWaitlist }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Sub-states for Step 0 (Invite typing)
  const [typedEmail, setTypedEmail] = useState("");
  const [invites, setInvites] = useState([
    { name: "Elena Petrova", email: "elena@synthflow.ai", status: "Pending" },
    { name: "Marcus Lee", email: "marcus@shook.co", status: "Joined" },
  ]);

  // Sub-states for Step 1 (Role selector)
  const [selectedRole, setSelectedRole] = useState(0);

  // Sub-states for Step 3 (Access switches)
  const [accessToggles, setAccessToggles] = useState([true, false, true, false]);

  const steps = [
    {
      title: "Add Team Members",
      desc: "Invite new users to your workspace with their email address.",
    },
    {
      title: "Assign Roles",
      desc: "Give every person the right role — Admin, Editor or Viewer — in one click.",
    },
    {
      title: "Monitor Activity",
      desc: "Follow deals, projects and logins in real time from a single feed.",
    },
    {
      title: "Manage Access",
      desc: "Grant, pause or revoke access instantly with granular permissions.",
    },
  ];

  // Auto-progress steps
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, steps.length]);

  // Simulated typing effect when Step 0 is active
  useEffect(() => {
    if (activeStep !== 0) return;
    const text = "sofia@strise.com";
    let i = 0;
    setTypedEmail("");
    const typeInterval = setInterval(() => {
      i++;
      setTypedEmail(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(typeInterval);
      }
    }, 70);
    return () => clearInterval(typeInterval);
  }, [activeStep]);

  const handleAddInvite = () => {
    if (!typedEmail) return;
    sound.play("pop");
    const name = typedEmail.split("@")[0].replace(/^\w/, (c) => c.toUpperCase());
    setInvites((prev) => [{ name, email: typedEmail, status: "Sent" }, ...prev.slice(0, 2)]);
    setTypedEmail("");
  };

  const charles = USERS[0];

  return (
    <section id="how" className="relative py-20 sm:py-32">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        {/* Section Head */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end mb-14">
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-black">
              How it works
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-tight">
              Manage your team in Four simple steps
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md md:justify-self-end">
            Invite team members, assign roles and permissions, then monitor their activity and manage
            access from one centralized dashboard.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          {/* Steps List */}
          <div
            className="flex flex-col gap-2"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;

              return (
                <button
                  key={idx}
                  onClick={() => {
                    sound.play("click");
                    setActiveStep(idx);
                  }}
                  className="group relative w-full text-left py-4 border-b border-white/10 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox indicator */}
                    <span
                      className={`grid h-5 w-5 place-items-center rounded border transition-all duration-300 mt-0.5 ${
                        isActive || isPast
                          ? "bg-white border-white text-black"
                          : "border-white/40 text-transparent"
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>

                    <div className="flex-1">
                      <h3
                        className={`text-base font-medium transition-colors ${
                          isActive ? "text-white" : "text-white/70 group-hover:text-white"
                        }`}
                      >
                        {step.title}
                      </h3>

                      {/* Animated expandable description */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="mt-1.5 text-xs sm:text-sm text-muted max-w-sm overflow-hidden"
                          >
                            {step.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Step Progress Fill Line */}
                  {isActive && !isPaused && (
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 5.5, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-white"
                    />
                  )}
                </button>
              );
            })}

            <div className="mt-6">
              <button
                onClick={() => {
                  sound.play("click");
                  onOpenWaitlist();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all hover:bg-white/10"
              >
                Try it now <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Dynamic Glass Panel */}
          <div
            className="relative h-[420px] sm:h-[460px] w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Background Alpine Peak */}
            <div className="absolute inset-0 lg:inset-y-0 lg:left-0 lg:right-16 overflow-hidden rounded-3xl opacity-60 lg:opacity-100">
              <Image
                src="/images/peak.jpg"
                alt="Alpenglow mountain peak"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Overlaid Frosted Glass Card */}
            <div className="glass-panel absolute right-0 top-1/2 w-full max-w-sm -translate-y-1/2 rounded-2xl overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-sm text-white font-medium">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted" />
                  <span>
                    {activeStep === 0 && "Invite Members"}
                    {activeStep === 1 && "User Details"}
                    {activeStep === 2 && "User Activity"}
                    {activeStep === 3 && "Access Control"}
                  </span>
                </div>
                <MoreHorizontal className="h-4 w-4 text-muted cursor-pointer hover:text-white" />
              </div>

              {/* Dynamic Body based on active step */}
              <div className="p-5 min-h-[280px]">
                <AnimatePresence mode="wait">
                  {/* Step 0: Invite */}
                  {activeStep === 0 && (
                    <motion.div
                      key="step0"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <p className="text-xs text-muted">Invite by email</p>
                      <div className="flex gap-2">
                        <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white">
                          <Mail className="h-4 w-4 text-muted" />
                          <span>{typedEmail}</span>
                          <span className="inline-block h-3.5 w-[1px] bg-white animate-pulse" />
                        </div>
                        <button
                          onClick={handleAddInvite}
                          className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-black hover:bg-white/90"
                        >
                          Invite
                        </button>
                      </div>

                      <p className="text-xs text-muted pt-1">Recent invites</p>
                      <div className="space-y-2">
                        {invites.map((inv, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-2.5 text-xs text-white"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="grid h-7 w-7 place-items-center rounded-full bg-accent/20 text-[10px] font-bold text-accent">
                                {inv.name.slice(0, 2).toUpperCase()}
                              </span>
                              <div>
                                <p className="font-medium leading-none">{inv.name}</p>
                                <span className="text-[10px] text-muted">{inv.email}</span>
                              </div>
                            </div>
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${
                                inv.status === "Joined"
                                  ? "bg-emerald/15 text-emerald"
                                  : "bg-accent/15 text-accent"
                              }`}
                            >
                              {inv.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 1: Assign Roles */}
                  {activeStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-tr from-orange-500 to-amber-300 text-sm font-bold text-white shadow-lg">
                          CL
                        </span>
                        <div>
                          <strong className="block text-sm font-medium text-white">
                            {charles.name}
                          </strong>
                          <span className="text-xs text-muted">{charles.email}</span>
                        </div>
                      </div>

                      <p className="text-xs text-muted pt-1">Choose a role</p>
                      <div className="grid grid-cols-3 gap-2">
                        {["Admin", "Editor", "Viewer"].map((role, i) => (
                          <button
                            key={role}
                            onClick={() => {
                              sound.play("click");
                              setSelectedRole(i);
                            }}
                            className={`rounded-xl border p-2.5 text-left transition-all ${
                              selectedRole === i
                                ? "bg-white text-black border-white shadow-lg"
                                : "border-white/10 bg-white/5 text-white/70 hover:border-white/30"
                            }`}
                          >
                            <strong className="block text-xs font-semibold">{role}</strong>
                            <span className="text-[10px] opacity-70">
                              {i === 0 ? "Full access" : i === 1 ? "Edit content" : "Read only"}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white">
                        <div className="flex items-center gap-2.5">
                          <Lock className="h-4 w-4 text-accent" />
                          <div>
                            <p className="font-medium">Permissions</p>
                            <span className="text-[10px] text-muted">
                              {selectedRole === 0
                                ? "24 of 24 enabled"
                                : selectedRole === 1
                                ? "16 of 24 enabled"
                                : "6 of 24 enabled"}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] underline text-muted cursor-pointer hover:text-white">
                          View
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Activity */}
                  {activeStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-tr from-orange-500 to-amber-300 text-sm font-bold text-white shadow-lg">
                          CL
                        </span>
                        <div>
                          <strong className="block text-sm font-medium text-white">
                            {charles.name}
                          </strong>
                          <div className="mt-1 flex gap-1.5">
                            <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] text-white">
                              Admin
                            </span>
                            <span className="rounded bg-emerald/20 px-1.5 py-0.5 text-[10px] text-emerald">
                              Active
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-muted pt-1">Weekly productivity</p>
                      <div className="flex items-end gap-1.5 h-20 pt-2 pb-1">
                        {[40, 65, 52, 85, 60, 94, 75].map((val, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.6, delay: idx * 0.05 }}
                            style={{ height: `${val}%` }}
                            className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-white/20 to-white/90"
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white">
                        <div className="flex items-center gap-2.5">
                          <BarChart3 className="h-4 w-4 text-emerald" />
                          <div>
                            <p className="font-medium">Owned Deals</p>
                            <span className="text-[10px] text-muted">12 active deals</span>
                          </div>
                        </div>
                        <span className="text-[11px] underline text-muted cursor-pointer hover:text-white">
                          View details
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Access Control */}
                  {activeStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3"
                    >
                      {[
                        { title: "Workspace access", desc: "Login & dashboard" },
                        { title: "Billing & Plans", desc: "Invoices & subscriptions" },
                        { title: "Data Export", desc: "CSV & automated API" },
                        { title: "Suspend account", desc: "Temporarily freeze" },
                      ].map((item, idx) => {
                        const isOn = accessToggles[idx];
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between border-b border-white/5 pb-2 text-xs text-white"
                          >
                            <div>
                              <p className="font-medium">{item.title}</p>
                              <span className="text-[10px] text-muted">{item.desc}</span>
                            </div>
                            <button
                              onClick={() => {
                                sound.play("pop");
                                setAccessToggles((prev) => {
                                  const next = [...prev];
                                  next[idx] = !next[idx];
                                  return next;
                                });
                              }}
                              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                                isOn ? "bg-white" : "bg-white/20"
                              }`}
                            >
                              <span
                                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full shadow-lg ring-0 transition duration-200 ease-in-out ${
                                  isOn ? "translate-x-4 bg-black" : "translate-x-0 bg-white"
                                }`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
