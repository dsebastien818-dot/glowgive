"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { causes, categories, categoryLabels, platformStats } from "@/lib/data";
import CauseCard from "@/components/CauseCard";

export default function CausesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredCauses = activeCategory === "all"
    ? causes
    : causes.filter(c => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-surface-light">
      {/* Hero Header with image */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/6646773/pexels-photo-6646773.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Community support"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/95 via-accent-violet/90 to-accent-pink/95" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block text-sm font-bold text-white/80 uppercase tracking-wider mb-4">
              Pick a Cause
            </span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              These people need <span className="text-accent-pink">your help</span>
            </h1>
            <p className="text-white/90 text-base max-w-2xl mx-auto mb-8">
              Schools without books. Clinics without medicine. Families without clean water.
              Browse the list, pick what moves you, and see exactly where your money goes.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {[
                { value: String(platformStats.causes), label: "Causes" },
                { value: "€" + platformStats.raised.toLocaleString("en-US"), label: "Raised" },
                { value: platformStats.donors.toLocaleString("en-US"), label: "Donors" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs md:text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-ink-dark mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-accent-cyan to-accent-violet text-white shadow-md"
                    : "bg-surface-white text-ink-muted border border-surface-border hover:border-accent-cyan/40 hover:shadow-sm"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        <div className="mb-6 text-ink-muted">
          Showing <span className="font-semibold text-ink-dark">{filteredCauses.length}</span> causes
          {activeCategory !== "all" && (
            <> in <span className="font-semibold text-accent-violet">{categoryLabels[activeCategory]}</span></>
          )}
        </div>

        {/* Causes grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCauses.map((cause, i) => (
            <CauseCard key={cause.slug} cause={cause} index={i} />
          ))}
        </div>

        {filteredCauses.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface-muted flex items-center justify-center">
              <svg className="w-8 h-8 text-ink-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-ink-dark mb-2">No causes found</h3>
            <p className="text-ink-muted">Try selecting a different category.</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-surface-white border-t border-surface-border">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink-dark mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-ink-muted mb-6">
              Submit a cause you'd like to see on GlowGive or contact us for help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="px-6 py-3 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-semibold rounded-full hover:shadow-lg transition-all"
              >
                Submit a Cause
              </a>
              <a
                href="/how-it-works"
                className="px-6 py-3 text-accent-violet font-semibold rounded-full border border-accent-violet/30 hover:border-accent-violet transition-all"
              >
                Learn How It Works
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
