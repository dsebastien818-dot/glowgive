"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import type { Cause } from "@/lib/data";
import { CategoryIcon } from "./Icons";
import { categoryLabels } from "@/lib/data";

const categoryColors: Record<string, string> = {
  environment: "from-green-500/80 to-cyan-500/80",
  education: "from-blue-500/80 to-violet-500/80",
  health: "from-rose-500/80 to-pink-500/80",
  animals: "from-amber-500/80 to-orange-500/80",
  humanitarian: "from-violet-500/80 to-pink-500/80",
};

export default function CauseCard({ cause, index }: { cause: Cause; index: number }) {
  const progress = Math.round((cause.raised / cause.goal) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        href={`/causes/${cause.slug}`}
        className="block bg-surface-white rounded-2xl overflow-hidden border border-surface-border hover:border-accent-cyan/40 hover:shadow-xl transition-all group"
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={cause.image}
            alt={cause.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t ${categoryColors[cause.category]} opacity-40 group-hover:opacity-30 transition-opacity`} />

          {/* Category badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full border border-white/50 shadow-sm">
            <CategoryIcon category={cause.category} className="w-4 h-4 text-accent-violet" />
            <span className="text-xs font-medium text-ink-dark">
              {categoryLabels[cause.category]}
            </span>
          </div>

          {/* Progress badge */}
          <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-accent-cyan shadow-sm">
            {progress}% funded
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-ink-dark mb-2 group-hover:text-accent-cyan transition-colors">
            {cause.title}
          </h3>
          <p className="text-sm text-ink-muted mb-4 line-clamp-2">{cause.description}</p>

          {/* Progress bar */}
          <div className="mb-3">
            <div className="h-2.5 bg-surface-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-pink rounded-full"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-between items-center">
            <div>
              <span className="text-lg font-bold text-accent-cyan">€{cause.raised.toLocaleString()}</span>
              <span className="text-xs text-ink-light ml-1">of €{cause.goal.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-ink-muted">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {cause.donors.toLocaleString()}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
