"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-surface-light py-16">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-8">
            <Link href="/" className="hover:text-accent-violet transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink-dark">Cookie Policy</span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-8">
            Cookie Policy
          </h1>

          <div className="bg-surface-white rounded-2xl p-8 shadow-soft border border-surface-border space-y-8">
            <p className="text-ink-muted">
              Last updated: November 2024
            </p>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">What Are Cookies?</h2>
              <p className="text-ink-muted leading-relaxed">
                Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and understand how you use it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">Cookies We Use</h2>

              <div className="space-y-6">
                <div className="p-4 bg-surface-light rounded-xl">
                  <h3 className="font-semibold text-ink-dark mb-2">Essential Cookies</h3>
                  <p className="text-ink-muted text-sm">
                    Required for the platform to function. They enable core features like secure login and payment processing. Cannot be disabled.
                  </p>
                </div>

                <div className="p-4 bg-surface-light rounded-xl">
                  <h3 className="font-semibold text-ink-dark mb-2">Functional Cookies</h3>
                  <p className="text-ink-muted text-sm">
                    Remember your preferences (language, display settings) to provide a personalized experience.
                  </p>
                </div>

                <div className="p-4 bg-surface-light rounded-xl">
                  <h3 className="font-semibold text-ink-dark mb-2">Analytics Cookies</h3>
                  <p className="text-ink-muted text-sm">
                    Help us understand how visitors use our site, which pages are popular, and where we can improve. Data is anonymized.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">Third-Party Cookies</h2>
              <p className="text-ink-muted leading-relaxed">
                Some cookies are placed by our trusted partners for payment processing and analytics. These partners have their own privacy policies:
              </p>
              <ul className="list-disc list-inside text-ink-muted space-y-2 ml-4 mt-4">
                <li>Payment processors (for secure transactions)</li>
                <li>Analytics services (to improve our platform)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">Managing Cookies</h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                You can control cookies through your browser settings:
              </p>
              <ul className="list-disc list-inside text-ink-muted space-y-2 ml-4">
                <li>Block all cookies (may affect site functionality)</li>
                <li>Delete cookies after each session</li>
                <li>Allow cookies from specific sites only</li>
                <li>Set preferences for different types of cookies</li>
              </ul>
              <p className="text-ink-muted leading-relaxed mt-4">
                Note: Disabling certain cookies may limit your ability to use some features of GlowGive.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">Updates to This Policy</h2>
              <p className="text-ink-muted leading-relaxed">
                We may update this policy as our practices change. Check this page periodically for the latest information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">Contact Us</h2>
              <p className="text-ink-muted leading-relaxed">
                Questions about our cookie practices? Contact us at{" "}
                <a href="mailto:hello@glowgivehelp.org" className="text-accent-violet hover:underline">
                  hello@glowgivehelp.org
                </a>
              </p>
            </section>
          </div>

          {/* Back link */}
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="text-accent-violet hover:text-accent-flame transition-colors font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
