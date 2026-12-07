"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Choose a Cause",
    description: "Browse through verified causes and find one that resonates with you.",
    // Person browsing on laptop - Pexels
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "from-accent-cyan to-accent-violet",
  },
  {
    number: "02",
    title: "Set Your Amount",
    description: "Choose how much you want to give. Every amount makes a difference.",
    // Hand with coins/money donation - Pexels
    image: "https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "from-accent-violet to-accent-cyan",
  },
  {
    number: "03",
    title: "Make an Impact",
    description: "Complete your secure donation and see your contribution make a real difference.",
    // Happy children/people helped - Pexels
    image: "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "from-accent-cyan to-accent-violet",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-gradient-to-b from-surface-white to-surface-light relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-accent-cyan/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent-violet/5 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-accent-violet uppercase tracking-wider mb-4">
            3 Easy Steps
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-ink-dark mb-4">
            Pick. Give. <span className="text-gradient">Done.</span>
          </h2>
          <p className="text-ink-muted text-base max-w-xl mx-auto">
            No forms, no phone calls, no waiting. Your donation reaches people within days.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <Step key={step.number} step={step} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Step({ step, index, isInView }: { step: typeof steps[0]; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative group"
    >
      {/* Card */}
      <div className="bg-surface-white rounded-3xl overflow-hidden shadow-soft border border-surface-border group-hover:shadow-xl group-hover:border-accent-cyan/30 transition-all duration-300">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={step.image}
            alt={step.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${step.color} opacity-60`} />

          {/* Number badge */}
          <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
            <span className="text-lg font-bold text-accent-violet">{step.number}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-ink-dark mb-3">{step.title}</h3>
          <p className="text-ink-muted text-sm leading-relaxed">{step.description}</p>
        </div>
      </div>

      {/* Connector arrow (desktop) */}
      {index < steps.length - 1 && (
        <div className="hidden md:flex absolute top-1/2 -right-4 z-10 w-8 h-8 bg-accent-cyan rounded-full items-center justify-center shadow-md">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </motion.div>
  );
}
