"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function TermsPage() {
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
            <span className="text-ink-dark">Terms of Use</span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-8">
            Terms of Use
          </h1>

          <div className="bg-surface-white rounded-2xl p-8 shadow-soft border border-surface-border space-y-8">
            <p className="text-ink-muted">
              Last updated: November 2024
            </p>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">1. Acceptance of Terms</h2>
              <p className="text-ink-muted leading-relaxed">
                By accessing or using GlowGive, you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">2. Use of the Platform</h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                GlowGive is a donation platform connecting donors with verified charitable causes. You agree to:
              </p>
              <ul className="list-disc list-inside text-ink-muted space-y-2 ml-4">
                <li>Provide accurate information when creating an account</li>
                <li>Use the platform only for lawful purposes</li>
                <li>Not attempt to interfere with the platform's operation</li>
                <li>Not create multiple accounts or impersonate others</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">3. Donations</h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                When you make a donation through GlowGive:
              </p>
              <ul className="list-disc list-inside text-ink-muted space-y-2 ml-4">
                <li>Your donation is final and generally non-refundable</li>
                <li>98% of your donation goes directly to the cause</li>
                <li>2% covers platform operations and payment processing</li>
                <li>You will receive a receipt for tax purposes where applicable</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">4. Cause Verification</h2>
              <p className="text-ink-muted leading-relaxed">
                We verify all causes listed on our platform. However, we cannot guarantee the outcome of any charitable project. We provide regular updates and financial transparency for all active causes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">5. Intellectual Property</h2>
              <p className="text-ink-muted leading-relaxed">
                All content on GlowGive, including text, graphics, logos, and software, is owned by GlowGive or its licensors and protected by intellectual property laws. You may not reproduce or distribute our content without permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">6. Limitation of Liability</h2>
              <p className="text-ink-muted leading-relaxed">
                GlowGive is provided "as is" without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">7. Changes to Terms</h2>
              <p className="text-ink-muted leading-relaxed">
                We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">8. Contact</h2>
              <p className="text-ink-muted leading-relaxed">
                For questions about these terms, contact us at{" "}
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
