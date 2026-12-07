"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function PrivacyPage() {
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
            <span className="text-ink-dark">Privacy Policy</span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-8">
            Privacy Policy
          </h1>

          <div className="bg-surface-white rounded-2xl p-8 shadow-soft border border-surface-border space-y-8">
            <p className="text-ink-muted">
              Last updated: November 2024
            </p>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">1. Information We Collect</h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                When you use GlowGive, we collect information you provide directly:
              </p>
              <ul className="list-disc list-inside text-ink-muted space-y-2 ml-4">
                <li>Name and email address when you create an account</li>
                <li>Payment information when you make a donation (processed securely by our payment partners)</li>
                <li>Messages you send through our contact form</li>
                <li>Your donation history and preferences</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">2. How We Use Your Information</h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                We use your information to:
              </p>
              <ul className="list-disc list-inside text-ink-muted space-y-2 ml-4">
                <li>Process your donations and send receipts</li>
                <li>Send updates about causes you've supported</li>
                <li>Improve our platform and services</li>
                <li>Respond to your inquiries</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">3. Data Sharing</h2>
              <p className="text-ink-muted leading-relaxed">
                We never sell your personal data. We share information only with trusted partners who help us operate (payment processors, email services) and when required by law. All partners are bound by strict confidentiality agreements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">4. Data Security</h2>
              <p className="text-ink-muted leading-relaxed">
                We use industry-standard encryption (SSL/TLS) to protect your data in transit. Payment information is handled by PCI-compliant processors and never stored on our servers. We regularly review our security practices to keep your information safe.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">5. Your Rights</h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-ink-muted space-y-2 ml-4">
                <li>Access your personal data</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your data</li>
                <li>Opt out of marketing communications</li>
                <li>Export your data in a portable format</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-dark mb-4">6. Contact Us</h2>
              <p className="text-ink-muted leading-relaxed">
                If you have questions about this policy or your data, contact us at{" "}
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
