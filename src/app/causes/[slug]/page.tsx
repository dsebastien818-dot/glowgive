"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { causes, categoryLabels } from "@/lib/data";
import { CategoryIcon } from "@/components/Icons";

// Images par catégorie - 2 images différentes pour chaque
const categoryImages: Record<string, { img1: string; img2: string; alt1: string; alt2: string }> = {
  environment: {
    img1: "https://images.pexels.com/photos/2990650/pexels-photo-2990650.jpeg?auto=compress&cs=tinysrgb&w=600",
    img2: "https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt1: "Planting trees",
    alt2: "Clean nature",
  },
  education: {
    img1: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=600",
    img2: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt1: "Children learning",
    alt2: "School classroom",
  },
  health: {
    img1: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600",
    img2: "https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt1: "Medical care",
    alt2: "Healthcare workers",
  },
  animals: {
    img1: "https://images.pexels.com/photos/4588065/pexels-photo-4588065.jpeg?auto=compress&cs=tinysrgb&w=600",
    img2: "https://images.pexels.com/photos/5731863/pexels-photo-5731863.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt1: "Animal rescue",
    alt2: "Wildlife care",
  },
  humanitarian: {
    img1: "https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=600",
    img2: "https://images.pexels.com/photos/6994982/pexels-photo-6994982.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt1: "Volunteers helping",
    alt2: "Community support",
  },
};

// Updates simulés par cause
const getUpdates = (category: string) => {
  const updates: Record<string, { date: string; text: string }[]> = {
    environment: [
      { date: "Nov 15", text: "500 new trees planted this week in the northern region." },
      { date: "Nov 8", text: "Local volunteers joined for a beach cleanup event." },
    ],
    education: [
      { date: "Nov 18", text: "New batch of textbooks delivered to 3 rural schools." },
      { date: "Nov 10", text: "Teacher training program completed for 12 educators." },
    ],
    health: [
      { date: "Nov 20", text: "Mobile clinic reached 200 patients in remote villages." },
      { date: "Nov 12", text: "Medical supplies restocked at the main distribution center." },
    ],
    animals: [
      { date: "Nov 17", text: "15 rescued animals received vaccinations this month." },
      { date: "Nov 5", text: "New shelter facility opened for abandoned pets." },
    ],
    humanitarian: [
      { date: "Nov 19", text: "Emergency food packages distributed to 150 families." },
      { date: "Nov 11", text: "Clean water system installed in the eastern district." },
    ],
  };
  return updates[category] || updates.humanitarian;
};

export default function CauseDetailPage() {
  const params = useParams();
  const cause = causes.find(c => c.slug === params.slug);
  const [amount, setAmount] = useState<number>(50);
  const [step, setStep] = useState<"choose" | "form" | "sent">("choose");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!cause) return;
    setError(null);
    setSending(true);
    const f = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: f.firstName,
          lastName: f.lastName,
          email: f.email,
          phone: f.phone,
          website: f.website,
          subject: "donation",
          message: `Donation request: EUR ${amount} for "${cause.title}". Please contact me to complete the donation.`,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        return;
      }
      setStep("sent");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (!cause) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-light">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-dark mb-4">Cause not found</h1>
          <Link href="/causes" className="text-accent-cyan hover:underline">
            Back to causes
          </Link>
        </div>
      </div>
    );
  }

  const progress = Math.round((cause.raised / cause.goal) * 100);
  const images = categoryImages[cause.category] || categoryImages.humanitarian;
  const updates = getUpdates(cause.category);

  return (
    <div className="min-h-screen bg-surface-light">
      {/* Hero with image */}
      <section className="relative h-[45vh] min-h-[350px]">
        <Image
          src={cause.image}
          alt={cause.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-dark via-ink-dark/60 to-transparent" />

        {/* Breadcrumb */}
        <div className="absolute top-6 left-0 right-0">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-sm text-white/70"
            >
              <Link href="/causes" className="hover:text-white transition-colors">Causes</Link>
              <span>/</span>
              <span className="text-white">{cause.title}</span>
            </motion.div>
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 pb-10">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-4">
                <CategoryIcon category={cause.category} className="w-4 h-4" />
                {categoryLabels[cause.category]}
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white">
                {cause.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-surface-white rounded-2xl p-6 md:p-8 shadow-soft border border-surface-border"
            >
              <h2 className="font-bold text-ink-dark text-lg mb-4">What this cause is about</h2>
              <p className="text-ink-muted leading-relaxed mb-6">
                {cause.description}
              </p>
              <p className="text-ink-muted leading-relaxed">
                {cause.story}
              </p>
            </motion.div>

            {/* Images - variées par catégorie */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="aspect-video rounded-2xl overflow-hidden relative shadow-soft">
                <Image
                  src={images.img1}
                  alt={images.alt1}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-video rounded-2xl overflow-hidden relative shadow-soft">
                <Image
                  src={images.img2}
                  alt={images.alt2}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            {/* Recent Updates */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-surface-white rounded-2xl p-6 md:p-8 shadow-soft border border-surface-border"
            >
              <h2 className="font-bold text-ink-dark text-lg mb-4">Recent updates</h2>
              <div className="space-y-4">
                {updates.map((update, i) => (
                  <div key={i} className="flex gap-4 pb-4 border-b border-surface-border last:border-0 last:pb-0">
                    <div className="text-sm font-medium text-accent-violet whitespace-nowrap">{update.date}</div>
                    <p className="text-ink-muted text-sm">{update.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* How your donation helps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-br from-accent-cyan/5 to-accent-violet/5 rounded-2xl p-6 md:p-8 border border-accent-cyan/20"
            >
              <h2 className="font-bold text-ink-dark text-lg mb-4">How your donation helps</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { amount: "€10", impact: "Provides supplies for one day" },
                  { amount: "€50", impact: "Funds a week of operations" },
                  { amount: "€100", impact: "Supports a family for a month" },
                ].map((item) => (
                  <div key={item.amount} className="text-center p-4 bg-white rounded-xl">
                    <div className="text-2xl font-bold text-accent-cyan mb-1">{item.amount}</div>
                    <div className="text-xs text-ink-muted">{item.impact}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Donation card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-surface-white rounded-2xl p-6 shadow-soft border border-surface-border sticky top-24"
            >
              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between items-end mb-3">
                  <div>
                    <div className="text-2xl font-bold text-gradient">€{cause.raised.toLocaleString()}</div>
                    <div className="text-xs text-ink-light">raised of €{cause.goal.toLocaleString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-ink-dark">{progress}%</div>
                  </div>
                </div>
                <div className="h-3 bg-surface-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-pink rounded-full"
                  />
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-ink-muted">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-semibold text-ink-base">{cause.donors.toLocaleString()}</span> donors
                </div>
              </div>

              {/* Quick donate : le don passe d'abord par une discussion avec l'équipe */}
              {step !== "sent" ? (
                <>
                  <h3 className="font-bold text-ink-dark text-sm mb-3">Choose an amount</h3>
                  <div className="grid grid-cols-3 gap-2 mb-4" role="group" aria-label="Donation amount">
                    {[25, 50, 100].map(value => (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={amount === value}
                        onClick={() => setAmount(value)}
                        className={`py-2.5 rounded-xl font-bold text-sm border transition-all ${
                          amount === value
                            ? "border-accent-cyan bg-accent-cyan/10 text-accent-cyan"
                            : "bg-surface-muted text-ink-base border-surface-border hover:border-accent-cyan hover:bg-accent-cyan/10 hover:text-accent-cyan"
                        }`}
                      >
                        €{value}
                      </button>
                    ))}
                  </div>

                  {step === "choose" ? (
                    <button
                      type="button"
                      onClick={() => setStep("form")}
                      className="w-full py-3.5 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all"
                    >
                      Donate €{amount}
                    </button>
                  ) : (
                    <form onSubmit={handleRequest} className="space-y-3">
                      <p className="text-sm text-ink-muted">
                        Leave your details: our team will contact you to complete your donation.
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label htmlFor="req-first" className="sr-only">First name</label>
                          <input id="req-first" name="firstName" required placeholder="First name" autoComplete="given-name"
                            className="w-full px-3 py-2.5 bg-surface-muted border border-surface-border rounded-xl text-sm text-ink-dark placeholder-ink-light outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20" />
                        </div>
                        <div>
                          <label htmlFor="req-last" className="sr-only">Last name</label>
                          <input id="req-last" name="lastName" required placeholder="Last name" autoComplete="family-name"
                            className="w-full px-3 py-2.5 bg-surface-muted border border-surface-border rounded-xl text-sm text-ink-dark placeholder-ink-light outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20" />
                        </div>
                      </div>
                      <label htmlFor="req-email" className="sr-only">Email</label>
                      <input id="req-email" name="email" type="email" required placeholder="Email" autoComplete="email"
                        className="w-full px-3 py-2.5 bg-surface-muted border border-surface-border rounded-xl text-sm text-ink-dark placeholder-ink-light outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20" />
                      <label htmlFor="req-phone" className="sr-only">Phone (optional)</label>
                      <input id="req-phone" name="phone" type="tel" placeholder="Phone (optional)" autoComplete="tel"
                        className="w-full px-3 py-2.5 bg-surface-muted border border-surface-border rounded-xl text-sm text-ink-dark placeholder-ink-light outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20" />
                      {/* Champ piège anti-spam */}
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="req-website">Website</label>
                        <input id="req-website" name="website" tabIndex={-1} autoComplete="off" />
                      </div>
                      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                      <button
                        type="submit"
                        disabled={sending}
                        className="w-full py-3.5 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-bold rounded-xl hover:shadow-lg transition-all disabled:opacity-60"
                      >
                        {sending ? "Sending..." : `Request to donate €${amount}`}
                      </button>
                    </form>
                  )}
                </>
              ) : (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-4"
                >
                  <div className="inline-block -rotate-6 border-4 border-accent-violet/70 rounded-xl px-5 py-1 mb-3">
                    <span className="font-display text-3xl font-bold text-gradient tracking-widest">MERCI</span>
                  </div>
                  <p className="font-bold text-ink-dark">Thank you, your request was sent</p>
                  <p className="text-sm text-ink-muted mt-1">
                    Our team will contact you soon to complete your €{amount} donation to {cause.title}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep("choose")}
                    className="mt-4 text-sm text-accent-cyan font-semibold hover:underline"
                  >
                    Make another request
                  </button>
                </motion.div>
              )}

              {/* Trust badges */}
              <div className="mt-5 flex justify-center gap-6 text-xs text-ink-light">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Personal support
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-accent-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Clear process
                </span>
              </div>

              {/* Share */}
              <div className="mt-6 pt-5 border-t border-surface-border">
                <p className="text-xs text-ink-muted text-center mb-3">Share this cause</p>
                <div className="flex justify-center gap-3">
                  {["facebook", "twitter", "whatsapp"].map((social) => (
                    <button
                      key={social}
                      className="w-9 h-9 rounded-full bg-surface-muted flex items-center justify-center text-ink-muted hover:bg-accent-cyan/10 hover:text-accent-cyan transition-all"
                    >
                      <span className="text-xs font-bold uppercase">{social[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
