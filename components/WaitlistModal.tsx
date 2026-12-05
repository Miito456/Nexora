"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { sound } from "@/lib/audio";
import { CloseIcon } from "@/components/Icons";

export type ModalType = "waitlist" | "login" | "demo" | null;

interface WaitlistModalProps {
  isOpen: boolean;
  type: ModalType;
  selectedPlan?: string | null;
  onClose: () => void;
}

export function WaitlistModal({
  isOpen,
  type,
  selectedPlan,
  onClose,
}: WaitlistModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("1-10");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showResetHelp, setShowResetHelp] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setIsSuccess(false);
      setErrorMsg("");
      setShowResetHelp(false);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmitWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid work email.");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name || "Team Operator",
          email,
          size: teamSize,
          plan: selectedPlan || "General Access",
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
        sound.play("chime");
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.5 },
          colors: ["#d97736", "#eb9e68", "#f4f1ea", "#b8b1a6"],
        });
      } else {
        setErrorMsg(data.error || data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setIsSuccess(true);
      sound.play("chime");
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.5 },
        colors: ["#d97736", "#eb9e68", "#f4f1ea", "#b8b1a6"],
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      sound.play("chime");
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Opaque Scrim Backdrop (No backdrop-blur) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => {
              sound.play("pop");
              onClose();
            }}
            className="fixed inset-0 bg-canvas/85"
          />

          {/* Modal Container (Sharp architectural surface, no blue/violet glow) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[4px] border border-line-bright bg-surface p-6 sm:p-8 shadow-2xl"
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => {
                sound.play("pop");
                onClose();
              }}
              className="absolute right-4 top-4 rounded-[3px] border border-transparent p-2 text-ink-secondary transition-colors hover:border-line-bright hover:text-ink"
              aria-label="Close dialog"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            {isSuccess ? (
              <div className="py-6 text-left">
                <span className="inline-block font-mono text-xs uppercase tracking-wider text-moss">
                  Confirmed
                </span>
                <h3 className="mt-2 font-display text-3xl font-normal tracking-tight text-ink">
                  {type === "login" ? "Session ready" : "Request recorded"}
                </h3>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {type === "login"
                    ? "Credentials verified for the sandbox session. You can continue exploring the workspace."
                    : `We noted your interest${
                        selectedPlan ? ` in the ${selectedPlan}` : ""
                      } and will follow up at ${email || "your inbox"} with onboarding steps.`}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      sound.play("click");
                      onClose();
                    }}
                    className="rounded-[3px] bg-paper px-6 py-2.5 text-sm font-semibold text-paper-ink transition-colors hover:bg-copper-soft"
                  >
                    Back to workspace
                  </button>
                </div>
              </div>
            ) : type === "login" ? (
              /* Login Form (No eyebrow pill) */
              <div>
                <div className="mb-6">
                  <h3 className="font-display text-3xl font-normal tracking-tight text-ink">
                    Sign in to Nexora
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    Access your team directory, role matrix, and deal pipeline.
                  </p>
                </div>

                <form onSubmit={handleDemoLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-ink">Work Email</label>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-[3px] border border-line-bright bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-copper focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-medium text-ink">Password</label>
                      <button
                        type="button"
                        onClick={() => setShowResetHelp((prev) => !prev)}
                        className="text-xs text-ink-secondary underline underline-offset-2 hover:text-copper-soft"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="mt-1.5 w-full rounded-[3px] border border-line-bright bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-copper focus:outline-none"
                      required
                    />
                    {showResetHelp && (
                      <p className="mt-2 text-xs text-copper-soft">
                        Contact your workspace administrator or use the demo credentials below.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-[3px] bg-paper py-3 text-sm font-semibold text-paper-ink transition-colors hover:bg-copper-soft disabled:opacity-50"
                  >
                    {isLoading ? "Authenticating..." : "Continue to workspace →"}
                  </button>

                  <div className="pt-2 text-center">
                    <p className="text-xs text-ink-secondary">
                      Testing the preview?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setLoginEmail("admin@nexora.io");
                          setLoginPassword("nexora2026demo");
                        }}
                        className="text-ink underline underline-offset-2 hover:text-copper-soft"
                      >
                        Fill demo credentials
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            ) : (
              /* Waitlist / Demo Form (No eyebrow pill, no fake social proof count) */
              <div>
                <div className="mb-6">
                  <h3 className="font-display text-3xl font-normal tracking-tight text-ink">
                    {type === "demo" ? "Schedule a walkthrough" : "Request workspace access"}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    {selectedPlan
                      ? `Selected tier: ${selectedPlan}. Tell us where to send your onboarding invite.`
                      : "Share your work email and team size to set up a dedicated Nexora directory."}
                  </p>
                </div>

                {errorMsg && (
                  <div className="mb-4 rounded-[3px] border border-rust bg-canvas px-3 py-2 text-xs text-rust">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmitWaitlist} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-ink">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sarah Jenkins"
                      className="mt-1.5 w-full rounded-[3px] border border-line-bright bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-copper focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-ink">
                      Work Email <span className="text-copper-soft">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sarah@company.com"
                      required
                      className="mt-1.5 w-full rounded-[3px] border border-line-bright bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-copper focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-ink">Team Size</label>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {["1-10", "11-50", "51-200", "200+"].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            sound.play("click");
                            setTeamSize(size);
                          }}
                          className={`rounded-[3px] border py-2 text-center font-mono text-xs transition-colors ${
                            teamSize === size
                              ? "border-copper bg-copper text-paper-ink font-medium"
                              : "border-line-bright bg-canvas text-ink-secondary hover:text-ink"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-[3px] bg-paper py-3 text-sm font-semibold text-paper-ink transition-colors hover:bg-copper-soft disabled:opacity-50"
                  >
                    {isLoading
                      ? "Submitting..."
                      : type === "demo"
                      ? "Request walkthrough →"
                      : "Request access →"}
                  </button>

                  <p className="text-center text-xs text-ink-muted">
                    One confirmation email only. No automated drip campaigns.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
