"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const steps = [
  {
    num: "01",
    title: "Find a Cause",
    description: "Browse through verified causes across various categories — environment, education, health, animals, and humanitarian aid. Each cause is vetted to ensure your donation makes a real impact.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    num: "02",
    title: "Choose Your Amount",
    description: "Select a preset amount or enter a custom donation. Every contribution counts, whether it's €10 or €1,000. You'll see exactly how your donation will be used.",
    image: "https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    num: "03",
    title: "Make Your Donation",
    description: "Complete your donation securely through our encrypted payment system. We support all major payment methods and ensure your financial information stays protected.",
    image: "https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    num: "04",
    title: "Track Your Impact",
    description: "Receive updates on how your donation is being used. See the progress of causes you've supported and the real-world difference your generosity makes.",
    image: "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`grid md:grid-cols-2 gap-8 items-center ${isEven ? "" : "md:flex-row-reverse"}`}
    >
      {/* Image */}
      <div className={`relative ${isEven ? "md:order-1" : "md:order-2"}`}>
        <div className="relative rounded-3xl overflow-hidden shadow-xl">
          <Image
            src={step.image}
            alt={step.title}
            width={500}
            height={350}
            className="object-cover w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-accent-violet/30 to-transparent" />
        </div>
        {/* Number badge */}
        <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-violet rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-2xl font-bold text-white">{step.num}</span>
        </div>
      </div>

      {/* Content */}
      <div className={isEven ? "md:order-2" : "md:order-1"}>
        <h3 className="font-display text-2xl font-bold text-ink-dark mb-4">
          {step.title}
        </h3>
        <p className="text-ink-muted leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-surface-light">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/6646776/pexels-photo-6646776.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Volunteers"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-accent-violet/95 via-accent-cyan/90 to-accent-pink/95" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
              It's simpler than <span className="text-accent-pink">you think</span>
            </h1>
            <p className="text-white/90 text-base">
              No paperwork. No complicated forms. Pick a cause, choose an amount, done.
              Your money reaches people within days, not months.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="space-y-20">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-white border-t border-surface-border">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl font-bold text-ink-dark mb-4">
              Ready to Make an Impact?
            </h2>
            <p className="text-ink-muted mb-8 max-w-lg mx-auto">
              Join thousands of donors who are already making a difference through GlowGive.
            </p>
            <Link
              href="/causes"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-bold rounded-xl hover:shadow-lg transition-all"
            >
              Browse Causes
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
