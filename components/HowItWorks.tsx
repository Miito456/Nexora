"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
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
      code: "01",
      title: "Add team members by email",
      desc: "Provision new seats in seconds and track pending invitations from one queue.",
    },
    {
      code: "02",
      title: "Assign scoped roles",
      desc: "Give every person the right role (Admin, Editor, or Viewer) without editing config files.",
    },
    {
      code: "03",
      title: "Review live account activity",
      desc: "Follow owned deals, active projects, and recent logins in a chronological stream.",
    },
    {
      code: "04",
      title: "Revoke or pause access immediately",
      desc: "Freeze billing, exports, or workspace entry in one toggle when roles change.",
    },
  ];

  // Auto-progress steps when not interacting
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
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
    }, 65);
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
    <section id="workflow" className="relative border-b border-line py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)]">
        {/* Section Head (No eyebrow pill) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end mb-14">
          <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] font-normal tracking-tight text-ink leading-[1.04]">
            From first invite to access revocation, without IT tickets.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md md:justify-self-end leading-relaxed">
            Every permission change, role assignment, and seat removal happens in one place so
            operations teams stay in control as headcount shifts.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          {/* Steps List */}
          <div
            className="flex flex-col border-t border-line"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;

              return (
                <button
                  key={step.code}
                  type="button"
                  onClick={() => {
                    sound.play("click");
                    setActiveStep(idx);
                  }}
                  className="group relative w-full text-left py-5 border-b border-line transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-xs pt-1 transition-colors ${
                        isActive ? "text-copper-soft font-medium" : "text-ink-muted"
                      }`}
                    >
                      {step.code}
                    </span>

                    <div className="flex-1">
                      <h3
                        className={`text-base sm:text-lg font-medium transition-colors ${
                          isActive ? "text-ink" : "text-ink-secondary group-hover:text-ink"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="mt-2 text-sm text-ink-secondary max-w-md overflow-hidden"
                          >
                            {step.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Active indicator bar */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-[2px] w-full bg-copper" />
                  )}
                </button>
              );
            })}

            <div className="mt-7">
              <button
                type="button"
                onClick={() => {
                  sound.play("click");
                  onOpenWaitlist();
                }}
                className="inline-flex items-center gap-2 rounded-[3px] border border-line-bright bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-copper hover:text-copper-soft"
              >
                Request early access <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Interactive Opaque Panel over Alpine Photo */}
          <div
            className="relative h-[430px] sm:h-[460px] w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Background Alpine Peak */}
            <div className="absolute inset-0 lg:inset-y-0 lg:left-0 lg:right-16 overflow-hidden rounded-[4px] border border-line">
              <Image
                src="/images/peak.jpg"
                alt="Alpenglow mountain peak"
                fill
                className="object-cover brightness-75"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Solid Architectural Inspector Card (No glassmorphism) */}
            <div className="absolute right-0 top-1/2 w-full max-w-sm -translate-y-1/2 rounded-[4px] border border-line-bright bg-surface shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-line bg-canvas-subtle px-5 py-3.5 text-sm text-ink font-medium">
                <span>
                  {activeStep === 0 && "Invite Members"}
                  {activeStep === 1 && "Role Assignment"}
                  {activeStep === 2 && "Member Activity"}
                  {activeStep === 3 && "Access Switches"}
                </span>
                <span className="font-mono text-xs text-ink-muted">0{activeStep + 1} / 04</span>
              </div>

              {/* Dynamic Body */}
              <div className="p-5 min-h-[290px]">
                <AnimatePresence mode="wait">
                  {/* Step 0: Invite */}
                  {activeStep === 0 && (
                    <motion.div
                      key="step0"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <p className="text-xs font-medium text-ink-secondary">Invite by work email</p>
                      <div className="flex gap-2">
                        <div className="flex flex-1 items-center gap-1.5 rounded-[3px] border border-line-bright bg-canvas px-3 py-2 text-xs text-ink font-mono">
                          <span>{typedEmail}</span>
                          <span className="inline-block h-3.5 w-[1.5px] bg-copper" aria-hidden="true" />
                        </div>
                        <button
                          type="button"
                          onClick={handleAddInvite}
                          className="rounded-[3px] bg-paper px-3.5 py-2 text-xs font-semibold text-paper-ink hover:bg-copper-soft transition-colors"
                        >
                          Invite
                        </button>
                      </div>

                      <p className="text-xs font-medium text-ink-secondary pt-1">Recent invitations</p>
                      <div className="space-y-2">
                        {invites.map((inv, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between rounded-[3px] border border-line bg-canvas-subtle p-2.5 text-xs text-ink"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="grid h-7 w-7 place-items-center rounded-[2px] border border-line-bright bg-surface-raised font-mono text-[10px] font-medium text-ink">
                                {inv.name.slice(0, 2).toUpperCase()}
                              </span>
                              <div>
                                <p className="font-medium leading-none">{inv.name}</p>
                                <span className="text-[11px] text-ink-muted">{inv.email}</span>
                              </div>
                            </div>
                            <span
                              className={`rounded-[2px] px-2 py-0.5 font-mono text-[10px] font-medium ${
                                inv.status === "Joined"
                                  ? "bg-surface-raised text-moss"
                                  : "bg-surface-raised text-copper-soft"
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
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="grid h-11 w-11 place-items-center rounded-[3px] border border-line-bright font-mono text-sm font-medium text-ink"
                          style={{ backgroundColor: charles.tone }}
                        >
                          CL
                        </span>
                        <div>
                          <strong className="block text-sm font-medium text-ink">
                            {charles.name}
                          </strong>
                          <span className="text-xs text-ink-muted">{charles.email}</span>
                        </div>
                      </div>

                      <p className="text-xs font-medium text-ink-secondary pt-1">Select role scope</p>
                      <div className="grid grid-cols-3 gap-2">
                        {["Admin", "Editor", "Viewer"].map((role, i) => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => {
                              sound.play("click");
                              setSelectedRole(i);
                            }}
                            className={`rounded-[3px] border p-2.5 text-left transition-colors ${
                              selectedRole === i
                                ? "bg-paper text-paper-ink border-paper"
                                : "border-line-bright bg-canvas-subtle text-ink hover:border-ink-muted"
                            }`}
                          >
                            <strong className="block text-xs font-semibold">{role}</strong>
                            <span
                              className={`text-[11px] ${
                                selectedRole === i ? "text-paper-muted" : "text-ink-muted"
                              }`}
                            >
                              {i === 0 ? "Full access" : i === 1 ? "Edit records" : "Read only"}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between rounded-[3px] border border-line bg-canvas-subtle p-3 text-xs text-ink">
                        <div>
                          <p className="font-medium">Active permissions</p>
                          <span className="text-xs text-ink-secondary">
                            {selectedRole === 0
                              ? "24 of 24 capabilities enabled"
                              : selectedRole === 1
                              ? "16 of 24 capabilities enabled"
                              : "6 of 24 capabilities enabled"}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-copper-soft">Synced</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Activity */}
                  {activeStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="grid h-11 w-11 place-items-center rounded-[3px] border border-line-bright font-mono text-sm font-medium text-ink"
                          style={{ backgroundColor: charles.tone }}
                        >
                          CL
                        </span>
                        <div>
                          <strong className="block text-sm font-medium text-ink">
                            {charles.name}
                          </strong>
                          <div className="mt-1 flex gap-1.5 font-mono text-[10px]">
                            <span className="rounded-[2px] border border-line-bright bg-surface-raised px-1.5 py-0.5 text-ink">
                              Admin
                            </span>
                            <span className="rounded-[2px] bg-surface-raised px-1.5 py-0.5 text-moss">
                              Active
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs font-medium text-ink-secondary pt-1">Weekly actions logged</p>
                      <div className="flex items-end gap-1.5 h-20 pt-2 pb-1">
                        {[40, 65, 52, 85, 60, 94, 75].map((val, idx) => (
                          <div
                            key={idx}
                            style={{ height: `${val}%` }}
                            className={`flex-1 rounded-t-[2px] ${
                              idx === 5 ? "bg-copper" : "bg-ink-muted"
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between rounded-[3px] border border-line bg-canvas-subtle p-3 text-xs text-ink">
                        <div>
                          <p className="font-medium">Owned Deals</p>
                          <span className="text-xs text-ink-secondary">12 active deals in pipeline</span>
                        </div>
                        <span className="font-mono text-sm font-medium text-ink">12</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Access Control */}
                  {activeStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      {[
                        { title: "Workspace login", desc: "Directory and dashboard" },
                        { title: "Billing and plans", desc: "Invoices and seat changes" },
                        { title: "Data export", desc: "CSV downloads and API" },
                        { title: "Freeze account", desc: "Revoke active sessions" },
                      ].map((item, idx) => {
                        const isOn = accessToggles[idx];
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between border-b border-line pb-2.5 last:border-b-0 text-xs text-ink"
                          >
                            <div>
                              <p className="font-medium text-ink">{item.title}</p>
                              <span className="text-[11px] text-ink-secondary">{item.desc}</span>
                            </div>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={isOn}
                              aria-label={item.title}
                              onClick={() => {
                                sound.play("pop");
                                setAccessToggles((prev) => {
                                  const next = [...prev];
                                  next[idx] = !next[idx];
                                  return next;
                                });
                              }}
                              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-[2px] border transition-colors ${
                                isOn
                                  ? "border-copper bg-copper"
                                  : "border-line-bright bg-canvas"
                              }`}
                            >
                              <span
                                className={`pointer-events-none inline-block h-4 w-4 transform rounded-[1px] transition-transform ${
                                  isOn
                                    ? "translate-x-4 bg-paper-ink"
                                    : "translate-x-0 bg-ink-secondary"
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
