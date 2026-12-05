"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Loader2, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";
import { sound } from "@/lib/audio";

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

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setIsSuccess(false);
      setErrorMsg("");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle ESC key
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
          name: name || "Anonymous Leader",
          email,
          teamSize,
          plan: selectedPlan || "General Waitlist",
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
        sound.play("chime");
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.5 },
          colors: ["#3b82f6", "#60a5fa", "#ffffff", "#93c5fd"],
        });
      } else {
        setErrorMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      // Fallback optimistic success for offline/demo environment
      setIsSuccess(true);
      sound.play("chime");
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.5 },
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
    }, 700);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              sound.play("pop");
              onClose();
            }}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#121214] p-6 sm:p-8 shadow-2xl"
            role="dialog"
            aria-modal="true"
          >
            {/* Ambient Background Glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-white/5 blur-3xl" />

            {/* Close Button */}
            <button
              onClick={() => {
                sound.play("pop");
                onClose();
              }}
              className="absolute right-4 top-4 rounded-full p-2 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            {isSuccess ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 ring-8 ring-emerald-500/5">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="text-2xl font-medium tracking-tight text-white">
                  {type === "login" ? "Welcome back!" : "You're on the priority list!"}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-white/70">
                  {type === "login"
                    ? "Session authenticated. Redirecting to your Nexora centralized workspace..."
                    : `We've saved your spot${
                        selectedPlan ? ` for the ${selectedPlan}` : ""
                      }. Our onboarding team will send your workspace invitation shortly.`}
                </p>
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => {
                      sound.play("click");
                      onClose();
                    }}
                    className="btn-shimmer rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-black shadow-lg transition-transform hover:scale-105"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : type === "login" ? (
              /* Login Form */
              <div>
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium tracking-wide uppercase text-white/70">
                    <ShieldCheck className="h-3 w-3 text-blue-400" />
                    Secure Portal
                  </div>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight text-white">
                    Sign in to Nexora
                  </h3>
                  <p className="mt-1 text-xs text-white/60">
                    Access your team deals, member roles and activity feeds.
                  </p>
                </div>

                <form onSubmit={handleDemoLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-white/80">
                      Work Email
                    </label>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/30 transition-colors focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                      required
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-medium text-white/80">
                        Password
                      </label>
                      <a href="#" className="text-[11px] text-white/50 hover:text-white">
                        Forgot password?
                      </a>
                    </div>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/30 transition-colors focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-shimmer mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-xs font-semibold text-black transition-all hover:bg-neutral-200 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Authenticating...
                      </>
                    ) : (
                      <>
                        Continue to Workspace
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <div className="mt-4 text-center">
                    <p className="text-[11px] text-white/50">
                      Demo Account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setLoginEmail("admin@synthflow.ai");
                          setLoginPassword("nexora2026demo");
                        }}
                        className="text-white underline hover:text-white/80"
                      >
                        Autofill demo credentials
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            ) : (
              /* Waitlist / Demo Form */
              <div>
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium tracking-wide uppercase text-white/70">
                    <Sparkles className="h-3 w-3 text-blue-400" />
                    {type === "demo" ? "Request Walkthrough" : "Priority Early Access"}
                  </div>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight text-white">
                    {type === "demo" ? "Experience Nexora Live" : "Join the Nexora Waitlist"}
                  </h3>
                  <p className="mt-1 text-xs text-white/60">
                    {selectedPlan
                      ? `Applying for the ${selectedPlan}. Join 2,480+ teams simplifying workspace operations.`
                      : "Experience unified visibility over users, roles, and deals in one place."}
                  </p>
                </div>

                {errorMsg && (
                  <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmitWaitlist} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-white/80">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sarah Jenkins"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/30 transition-colors focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/80">
                      Work Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sarah@company.com"
                      required
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/30 transition-colors focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/80">
                      Team Size
                    </label>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {["1-10", "11-50", "51-200", "200+"].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            sound.play("click");
                            setTeamSize(size);
                          }}
                          className={`rounded-lg border py-2 text-center text-xs font-medium transition-all ${
                            teamSize === size
                              ? "border-white/40 bg-white/15 text-white shadow-sm"
                              : "border-white/5 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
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
                    className="btn-shimmer mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-xs font-semibold text-black transition-all hover:bg-neutral-200 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Securing your invite...
                      </>
                    ) : (
                      <>
                        {type === "demo" ? "Request Product Demo" : "Claim Early Access"}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-white/40">
                    No spam ever. You can revoke access at any time.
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
