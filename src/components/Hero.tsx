"use client";

import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useIntro } from "./IntroProvider";

const ease = [0.22, 1, 0.36, 1] as const;
const HEART =
  "M16 28.8C5.6 20.4 2 15.2 2 10.4c0-4.4 3.2-7.6 7.2-7.6 2.4 0 4.8 1.2 6.8 3.6 2-2.4 4.4-3.6 6.8-3.6 4 0 7.2 3.2 7.2 7.6 0 4.8-3.6 10-14 18.4z";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const heartDraw = useMotionValue(0);
  const { ready } = useIntro();

  useEffect(() => {
    if (!ready) return;
    const c = animate(heartDraw, 1, { duration: 2.6, delay: 0.4, ease });
    return () => c.stop();
  }, [heartDraw, ready]);

  return (
    <section ref={ref} className="relative min-h-[92vh] flex items-end overflow-hidden bg-ink-dark">
      {/* Photo nette, sans voile de couleur : seulement un fond sombre pour la lisibilité */}
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-x-0 -top-[12%] bottom-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={ready ? { scale: 1 } : undefined}
          transition={{ duration: 1.8, ease }}
        >
          <Image
            src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Volunteers helping their community"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/90 via-ink-dark/40 to-ink-dark/10" />
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          animate={reduce ? undefined : { scale: [1, 1.05, 1, 1.07, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8, delay: 3, ease: "easeInOut" }}
          className="absolute -right-[10%] top-[10%] w-[80vw] max-w-[640px] opacity-40 pointer-events-none overflow-visible"
        >
          <motion.path
            d={HEART}
            fill="none"
            stroke="#ffc21a"
            strokeWidth={0.22}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: heartDraw }}
          />
        </motion.svg>
      </motion.div>

      <div className="relative w-full max-w-6xl mx-auto px-6 pt-32 pb-12 md:pb-16">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, ease }}
              className="inline-block bg-accent-sun px-3 py-1.5 mb-6 text-xs font-bold uppercase tracking-[0.2em] text-ink-dark"
            >
              Verified causes · 98% reaches the people
            </motion.p>

            <h1 className="font-display font-extrabold text-white leading-[0.92] tracking-tight text-[clamp(3rem,9.5vw,7.5rem)] mb-8">
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={ready ? { y: 0 } : undefined}
                  transition={{ duration: 0.9, ease }}
                >
                  Your heart can{" "}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-3">
                <motion.span
                  className="block text-accent-sun"
                  initial={{ y: "110%" }}
                  animate={ready ? { y: 0 } : undefined}
                  transition={{ duration: 0.9, ease, delay: 0.12 }}
                >
                  change lives.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.5, ease }}
              className="text-base md:text-lg text-white/90 mb-8 max-w-xl"
            >
              Every day, real people face real struggles. A child needs school supplies. A family needs clean
              water. With your help, we turn hope into action.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.65, ease }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/causes"
                className="px-8 py-4 bg-accent-sun text-ink-dark font-bold rounded-md shadow-[5px_5px_0_0_#ffffff] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_#ffffff] transition-all"
              >
                Donate now
              </Link>
              <Link
                href="/how-it-works"
                className="px-8 py-4 border-2 border-white text-white font-bold rounded-md hover:bg-white hover:text-ink-dark transition-colors"
              >
                Get help
              </Link>
            </motion.div>
          </div>

          {/* Carte de cause : à plat, ombre dure, sans verre dépoli */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="relative hidden lg:block"
          >
            <div className="bg-white p-6 rounded-lg shadow-[10px_10px_0_0_#ffc21a]">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-flame mb-2">Featured cause</p>
              <div className="font-display text-2xl font-extrabold text-ink-dark leading-tight">Clean Water Project</div>
              <div className="text-sm text-ink-muted mb-5">847 donors</div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-display text-3xl font-extrabold text-accent-violet">€32,500</span>
                <span className="text-sm text-ink-muted">of €50,000</span>
              </div>
              <div className="h-3 bg-surface-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={ready ? { width: "65%" } : undefined}
                  transition={{ duration: 1.5, delay: 0.9, ease }}
                  className="h-full bg-accent-violet"
                />
              </div>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={ready ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="bg-accent-cyan text-white px-4 py-2 rounded-md font-display font-extrabold text-xl"
              >
                +€250 <span className="text-xs font-bold opacity-90">just donated</span>
              </motion.div>
              <div className="bg-ink-dark text-white px-4 py-2 rounded-md">
                <span className="font-display text-xl font-extrabold text-accent-sun">15K+</span>{" "}
                <span className="text-xs text-white/80">happy donors</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-14 flex flex-wrap gap-3"
        >
          {["Environment", "Education", "Health", "Humanitarian"].map((cat) => (
            <Link
              key={cat}
              href={`/causes?category=${cat.toLowerCase()}`}
              className="px-4 py-2 border border-white/60 text-white text-sm font-semibold rounded-md hover:bg-white hover:text-ink-dark transition-colors"
            >
              {cat}
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
