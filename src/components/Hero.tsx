"use client";

import { animate, motion, useMotionValue, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const heartDraw = useMotionValue(0);

  useEffect(() => {
    const c = animate(heartDraw, 1, { duration: 2.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [heartDraw]);

  return (
    <section ref={ref} className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image - volunteers helping */}
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-x-0 -top-[12%] bottom-0">
        <Image
          src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Volunteers helping community"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient overlay - vivid colors */}
        {/* Cœur qui se dessine puis bat */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          animate={reduce ? undefined : { scale: [1, 1.05, 1, 1.07, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8, delay: 3, ease: "easeInOut" }}
          className="absolute -right-[12%] top-[14%] w-[88vw] max-w-[680px] opacity-30 pointer-events-none overflow-visible"
        >
          <motion.path
            d="M16 28.8C5.6 20.4 2 15.2 2 10.4c0-4.4 3.2-7.6 7.2-7.6 2.4 0 4.8 1.2 6.8 3.6 2-2.4 4.4-3.6 6.8-3.6 4 0 7.2 3.2 7.2 7.6 0 4.8-3.6 10-14 18.4z"
            fill="none"
            stroke="white"
            strokeWidth={0.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: heartDraw }}
          />
        </motion.svg>

        <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/90 via-accent-cyan/70 to-accent-pink/80" />
        {/* Animated orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="hidden sm:block absolute top-20 right-20 w-96 h-96 bg-accent-pink/40 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="hidden sm:block absolute bottom-20 left-20 w-80 h-80 bg-accent-cyan/40 rounded-full blur-[80px]"
        />
      </motion.div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-40 md:py-20 md:pb-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-accent-pink rounded-full animate-pulse" />
              <span className="text-sm text-white font-medium">Every donation counts</span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease }}
                >
                  Your heart can
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="relative isolate inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.12 }}
                >
                  change lives
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.9, ease }}
                    className="absolute bottom-1 left-0 h-3 w-full origin-left bg-accent-pink/50 -z-10"
                  />
                </motion.span>
              </span>
            </h1>

            <p className="text-base md:text-lg text-white/90 mb-8 max-w-lg">
              Every day, real people face real struggles. A child needs school supplies.
              A family needs clean water. With your help, we turn hope into action.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/causes"
                className="group px-8 py-4 bg-white text-accent-violet font-bold rounded-full hover:bg-accent-pink hover:text-white transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Donate Now
              </Link>
              <Link
                href="/how-it-works"
                className="px-8 py-4 text-white font-semibold rounded-full border-2 border-white/40 hover:bg-white/20 hover:border-white transition-all"
              >
                Get Help
              </Link>
            </div>
          </motion.div>

          {/* Right: Floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Main card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-ink-dark">Clean Water Project</div>
                  <div className="text-sm text-ink-muted">847 donors</div>
                </div>
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-accent-violet">€32,500</span>
                  <span className="text-ink-muted">of €50,000</span>
                </div>
                <div className="h-3 bg-surface-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 1.5, delay: 0.8 }}
                    className="h-full bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-pink rounded-full"
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating donation notification */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute -right-4 top-1/2 bg-gradient-to-r from-accent-pink to-accent-violet rounded-2xl p-4 shadow-xl text-white"
            >
              <div className="text-2xl font-bold">+€250</div>
              <div className="text-xs text-white/80">Just donated!</div>
            </motion.div>

            {/* Stats badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute -left-8 bottom-8 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="text-3xl font-bold text-accent-cyan">15K+</div>
              <div className="text-xs text-ink-muted">Happy donors</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Category pills at bottom */}
      <div className="absolute bottom-0 left-0 right-0 py-6">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            {["Environment", "Education", "Health", "Humanitarian"].map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
              >
                <Link
                  href={`/causes?category=${cat.toLowerCase()}`}
                  className="inline-block px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full border border-white/30 hover:bg-white hover:text-accent-violet transition-all"
                >
                  {cat}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
