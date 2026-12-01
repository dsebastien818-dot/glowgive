"use client";

import { motion } from "motion/react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const contactInfo = [
  {
    label: "Email",
    value: "hello@glowgivehelp.org",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+370 600 12345",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: "Address",
    value: "Vilnius, Lithuania",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSending(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        return;
      }
      form.reset();
      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-light">
      {/* Hero Header with image */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Team collaboration"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-accent-violet/95 via-accent-pink/90 to-accent-cyan/95" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block text-sm font-bold text-white/80 uppercase tracking-wider mb-4">
              Talk to Us
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
              Questions? <span className="text-accent-pink">We answer</span>
            </h1>
            <p className="text-white/90 text-base max-w-2xl mx-auto">
              Not sure where to donate? Want to submit a cause? Just curious how it works?
              Drop us a line — we reply within a day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-2xl font-bold text-ink-dark mb-6">
              Contact Information
            </h2>

            <div className="space-y-4 mb-10">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 bg-surface-white rounded-xl border border-surface-border hover:border-accent-cyan/30 hover:shadow-sm transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-cyan/10 to-accent-violet/10 flex items-center justify-center text-accent-cyan">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-ink-light uppercase tracking-wide">{item.label}</div>
                    <div className="text-ink-dark font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg mb-8">
              <Image
                src="https://images.pexels.com/photos/6994982/pexels-photo-6994982.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Our team helping"
                width={500}
                height={300}
                className="object-cover w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent-violet/40 to-transparent" />
            </div>

            {/* FAQ teaser */}
            <div className="p-6 bg-gradient-to-br from-accent-cyan/5 to-accent-violet/5 rounded-2xl border border-accent-cyan/20">
              <h3 className="font-semibold text-ink-dark mb-2">Frequently Asked Questions</h3>
              <p className="text-ink-muted text-sm mb-4">
                Find answers to common questions about donations, causes, and how GlowGive works.
              </p>
              <Link
                href="/#faq"
                className="inline-flex items-center gap-2 text-accent-cyan font-medium text-sm hover:text-accent-violet transition-colors"
              >
                View FAQ
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-surface-white rounded-2xl p-8 border border-surface-border shadow-sm">
              <h2 className="font-display text-2xl font-bold text-ink-dark mb-6">
                Send us a Message
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-ink-dark mb-2" role="status">Message Sent!</h3>
                  <p className="text-ink-muted mb-6">We'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-accent-cyan font-medium hover:text-accent-violet transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-first" className="block text-sm font-medium text-ink-base mb-2">First Name</label>
                      <input id="contact-first" name="firstName"
                        type="text"
                        required
                        onFocus={() => setFocused("first")}
                        onBlur={() => setFocused(null)}
                        className={`w-full px-4 py-3 bg-surface-muted border rounded-xl text-ink-dark placeholder-ink-light outline-none transition-all ${
                          focused === "first" ? "border-accent-cyan ring-2 ring-accent-cyan/20" : "border-surface-border"
                        }`}
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-last" className="block text-sm font-medium text-ink-base mb-2">Last Name</label>
                      <input id="contact-last" name="lastName"
                        type="text"
                        required
                        onFocus={() => setFocused("last")}
                        onBlur={() => setFocused(null)}
                        className={`w-full px-4 py-3 bg-surface-muted border rounded-xl text-ink-dark placeholder-ink-light outline-none transition-all ${
                          focused === "last" ? "border-accent-cyan ring-2 ring-accent-cyan/20" : "border-surface-border"
                        }`}
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-ink-base mb-2">Email</label>
                    <input id="contact-email" name="email"
                      type="email"
                      required
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      className={`w-full px-4 py-3 bg-surface-muted border rounded-xl text-ink-dark placeholder-ink-light outline-none transition-all ${
                        focused === "email" ? "border-accent-violet ring-2 ring-accent-violet/20" : "border-surface-border"
                      }`}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-ink-base mb-2">Subject</label>
                    <select id="contact-subject" name="subject"
                      onFocus={() => setFocused("subject")}
                      onBlur={() => setFocused(null)}
                      className={`w-full px-4 py-3 bg-surface-muted border rounded-xl text-ink-dark outline-none transition-all ${
                        focused === "subject" ? "border-accent-cyan ring-2 ring-accent-cyan/20" : "border-surface-border"
                      }`}
                    >
                      <option value="">Select a topic</option>
                      <option value="donation">Question about donations</option>
                      <option value="cause">Submit a cause</option>
                      <option value="partnership">Partnership inquiry</option>
                      <option value="volunteer">Volunteer opportunities</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-ink-base mb-2">Message</label>
                    <textarea id="contact-message" name="message"
                      required
                      rows={4}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      className={`w-full px-4 py-3 bg-surface-muted border rounded-xl text-ink-dark placeholder-ink-light outline-none transition-all resize-none ${
                        focused === "message" ? "border-accent-violet ring-2 ring-accent-violet/20" : "border-surface-border"
                      }`}
                      placeholder="How can we help you?"
                    />
                  </div>

                  {/* Champ piège anti-spam : invisible pour les humains */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-4 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
