"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function HandsHeart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 bg-gradient-to-b from-surface-light to-surface-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Text content */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-bold text-accent-pink uppercase tracking-wider mb-4">
            One Last Thing
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-6">
            It only takes <span className="text-gradient">one person</span> to start
          </h2>
          <p className="text-ink-muted text-base max-w-2xl mx-auto">
            You. Right now. That's all it takes. Pick a cause, give what you can, and watch the ripple effect begin.
          </p>
        </motion.div>

        {/* Quick action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-8 mb-16"
        >
          {[
            { label: "Donate", href: "/causes", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", color: "from-accent-pink to-accent-violet" },
            { label: "Volunteer", href: "/about", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", color: "from-accent-cyan to-accent-violet" },
            { label: "Get Help", href: "/contact", icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z", color: "from-accent-violet to-accent-pink" },
            { label: "Contact Us", href: "/contact", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", color: "from-accent-cyan to-accent-pink" },
          ].map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-3 group"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all shadow-md`}
              >
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                </svg>
              </motion.div>
              <span className="text-sm font-semibold text-ink-muted group-hover:text-accent-violet transition-colors">
                {item.label}
              </span>
            </Link>
          ))}
        </motion.div>

        {/* Hands forming heart - full width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="relative">
            <Image
              src="/images/hands-heart.png"
              alt="Diverse hands forming heart together"
              width={800}
              height={500}
              className="object-contain w-full"
            />
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/causes"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-accent-pink via-accent-violet to-accent-cyan text-white font-bold text-lg rounded-full hover:shadow-xl hover:scale-105 transition-all"
          >
            Start Your Journey Today
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
