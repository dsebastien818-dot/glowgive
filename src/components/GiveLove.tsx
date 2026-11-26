"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { platformStats } from "@/lib/data";

export default function GiveLove() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 bg-gradient-to-b from-surface-white via-accent-violet/5 to-surface-white overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-pink/10 rounded-full blur-[80px]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image with volunteers */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Colored background shape */}
              <div className="absolute -inset-4 bg-gradient-to-br from-accent-pink/20 via-accent-violet/20 to-accent-cyan/20 rounded-[60px] rotate-3" />

              {/* Main image - volunteers helping */}
              <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Volunteers helping together"
                  width={600}
                  height={500}
                  className="object-cover w-full"
                />
                {/* Soft gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent-violet/20 to-transparent" />
              </div>

              {/* Floating heart badge */}
              <motion.div
                animate={{ y: [0, -8, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-1/4 bg-gradient-to-br from-accent-pink to-accent-violet rounded-2xl p-4 shadow-xl"
              >
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </motion.div>

              {/* Floating donors badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute -left-4 bottom-1/4 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="text-2xl font-bold text-accent-cyan">{platformStats.donors.toLocaleString("en-US")}</div>
                <div className="text-xs text-ink-muted">Donors</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-sm font-bold text-accent-pink uppercase tracking-wider mb-4">
              Why It Matters
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-6 leading-tight">
              Small acts,{" "}
              <span className="text-gradient">big changes</span>
            </h2>
            <p className="text-ink-muted text-base mb-8 leading-relaxed">
              Last month, 847 people chipped in €5 each. That funded a water well for an entire village.
              You don't need to give a fortune — just what feels right. Every euro finds its way to someone who needs it.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/causes"
                className="px-8 py-4 bg-gradient-to-r from-accent-pink to-accent-violet text-white font-bold rounded-full hover:shadow-lg hover:scale-105 transition-all"
              >
                Start Giving
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 text-accent-violet font-semibold rounded-full border-2 border-accent-violet/30 hover:border-accent-violet hover:bg-accent-violet/5 transition-all"
              >
                Learn More
              </Link>
            </div>

            {/* Quick links */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Donate", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", color: "from-accent-pink to-accent-violet" },
                { label: "Volunteer", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", color: "from-accent-cyan to-accent-violet" },
                { label: "Get Help", icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z", color: "from-accent-violet to-accent-pink" },
                { label: "Contact", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", color: "from-accent-cyan to-accent-pink" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center group cursor-pointer"
                >
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-md`}>
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-ink-muted group-hover:text-accent-violet transition-colors">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
