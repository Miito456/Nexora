import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Nexora",
  description: "How Nexora collects, processes, and protects workspace account information.",
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-ink-muted">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 border-t border-line pt-8 text-sm sm:text-base text-ink-secondary leading-relaxed">
          <section>
            <h2 className="font-display text-2xl text-ink mb-2">1. Information collected</h2>
            <p>
              When you request workspace access or subscribe to release notes, Nexora collects only
              the name, work email address, and team size you submit through the form.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink mb-2">2. How we use data</h2>
            <p>
              Submitted contact details are used solely to provision requested access, schedule
              walkthroughs, and send product updates you explicitly opt into. We do not sell or
              broker contact lists.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink mb-2">3. Data removal</h2>
            <p>
              You may request deletion of your stored contact record at any time by writing to{" "}
              <a href="mailto:hello@nexora.io" className="text-ink underline hover:text-copper-soft">
                hello@nexora.io
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
