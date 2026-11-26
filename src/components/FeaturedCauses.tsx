"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { causes, platformStats } from "@/lib/data";
import CauseCard from "./CauseCard";

export default function FeaturedCauses() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Show top 6 causes by progress
  const featured = causes
    .sort((a, b) => (b.raised / b.goal) - (a.raised / a.goal))
    .slice(0, 6);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.pexels.com/photos/6646965/pexels-photo-6646965.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Helping community"
          fill
          className="object-cover opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-white via-surface-light to-surface-white" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header with side image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-bold text-accent-violet uppercase tracking-wider mb-4">
              Where Your Money Goes
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-6">
              Causes that need <span className="text-gradient">you</span>
            </h2>
            <p className="text-ink-muted text-base mb-8">
              These aren't just projects — they're real people waiting for a breakthrough.
              A school that needs books. A clinic that needs supplies. Pick one that speaks to you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/causes"
                className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-bold rounded-full hover:shadow-lg hover:scale-105 transition-all"
              >
                View All Causes
              </Link>
              <Link
                href="/how-it-works"
                className="px-8 py-4 text-accent-violet font-semibold rounded-full border-2 border-accent-violet/30 hover:border-accent-violet transition-all"
              >
                How It Works
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://images.pexels.com/photos/6994982/pexels-photo-6994982.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Volunteers distributing aid"
                width={500}
                height={350}
                className="object-cover w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent-violet/30 to-transparent" />
            </div>

            {/* Floating stats */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold text-ink-dark">€{platformStats.raised.toLocaleString("en-US")}</div>
                  <div className="text-sm text-ink-muted">Total Raised</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Causes grid - 6 causes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featured.map((cause, i) => (
            <CauseCard key={cause.slug} cause={cause} index={i} />
          ))}
        </div>

        {/* Bottom CTA bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-surface-white rounded-3xl p-8 border border-surface-border flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-accent-pink/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-accent-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-ink-dark text-xl">Can't find what you're looking for?</h3>
              <p className="text-ink-muted">Browse all {platformStats.causes} causes or suggest a new one.</p>
            </div>
          </div>
          <Link
            href="/causes"
            className="px-8 py-4 bg-accent-pink text-white font-bold rounded-full hover:shadow-lg transition-all whitespace-nowrap"
          >
            Browse All Causes
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
