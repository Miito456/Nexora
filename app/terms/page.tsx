import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Nexora",
  description: "Terms governing access to the Nexora workspace platform and interactive preview.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink py-16 sm:py-24">
      <div className="mx-auto w-[min(760px,100%-32px)]">
        <Link
          href="/"
          className="inline-block font-mono text-xs text-copper-soft hover:text-ink transition-colors"
        >
          ← Back to Nexora
        </Link>

        <h1 className="font-display mt-6 text-4xl sm:text-5xl font-normal tracking-tight text-ink">
          Terms of Service
        </h1>
        <p className="mt-3 font-mono text-xs text-ink-muted">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 border-t border-line pt-8 text-sm sm:text-base text-ink-secondary leading-relaxed">
          <section>
            <h2 className="font-display text-2xl text-ink mb-2">1. Workspace access</h2>
            <p>
              Nexora provides team directory, role management, and deal tracking tools. Access to
              hosted workspaces is subject to seat plan limits selected by your organization.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink mb-2">2. Acceptable use</h2>
            <p>
              Administrators are responsible for managing member permissions within their workspace
              and ensuring credentials are revoked promptly when team members depart.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink mb-2">3. Billing and cancellation</h2>
            <p>
              Paid plans renew on a monthly or annual cycle according to your selected billing
              interval. Subscriptions can be canceled at any time prior to the next billing date.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
