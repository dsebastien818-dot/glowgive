"use client";

import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from "motion/react";
import { useRef } from "react";

const HEART =
  "M16 28.8C5.6 20.4 2 15.2 2 10.4c0-4.4 3.2-7.6 7.2-7.6 2.4 0 4.8 1.2 6.8 3.6 2-2.4 4.4-3.6 6.8-3.6 4 0 7.2 3.2 7.2 7.6 0 4.8-3.6 10-14 18.4z";

const steps = [
  { title: "You give €50.", text: "A gift, big or small. It starts with one decision." },
  { title: "€49 reaches the cause.", text: "98% goes directly to the people who need it, and you can follow where it lands." },
  { title: "A life moves forward.", text: "Clean water, a school kit, a warm meal. That is your glow." },
];

function Caption({
  p,
  range,
  title,
  text,
}: {
  p: MotionValue<number>;
  range: [number, number, number, number];
  title: string;
  text: string;
}) {
  const opacity = useTransform(p, range, [0, 1, 1, 0]);
  const y = useTransform(p, range, [28, 0, 0, -28]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 top-0 text-center px-6">
      <h3 className="font-display text-2xl md:text-4xl font-bold text-ink-dark mb-2">{title}</h3>
      <p className="text-base md:text-lg text-ink-muted max-w-md mx-auto">{text}</p>
    </motion.div>
  );
}

function Ripple({ p, start }: { p: MotionValue<number>; start: number }) {
  const scale = useTransform(p, [start, 1], [0.5, 2.1]);
  const opacity = useTransform(p, [start, start + 0.06, 1], [0, 0.45, 0]);
  return (
    <motion.div
      style={{ scale, opacity }}
      className="absolute left-1/2 top-1/2 -ml-[35%] -mt-[35%] w-[70%] h-[70%] rounded-full border-2 border-accent-violet/50"
    />
  );
}

export default function ImpactStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const draw = useTransform(p, [0, 0.22], [0, 1]);
  const fill = useTransform(p, [0.22, 0.5], [0, 1]);
  const heartScale = useTransform(p, [0, 0.5, 0.8, 1], [0.85, 1, 1.05, 1.12]);
  const glow = useTransform(p, [0.4, 0.9], [0, 0.9]);
  const amount = useTransform(p, [0, 0.22], [0, 50]);
  const amountText = useTransform(amount, (v) => `€${Math.round(v)}`);
  const bar = useTransform(p, [0.25, 0.55], ["0%", "98%"]);

  if (reduce) {
    return (
      <section className="py-20 bg-surface-light">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-10">
            Where your gift goes
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title}>
                <h3 className="font-display text-xl font-bold text-ink-dark mb-2">{s.title}</h3>
                <p className="text-ink-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="Where your gift goes" className="relative h-[320vh] bg-surface-light">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center gap-6 px-6 pt-16">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-accent-violet">
          Follow your gift
        </p>

        <div className="relative w-[min(62vw,38vh,380px)] aspect-square">
          <motion.div
            style={{ opacity: glow }}
            className="absolute inset-[-15%] rounded-full bg-gradient-to-br from-accent-cyan via-accent-violet to-accent-pink blur-3xl"
          />
          <Ripple p={p} start={0.5} />
          <Ripple p={p} start={0.62} />
          <Ripple p={p} start={0.74} />
          <motion.svg viewBox="0 0 32 32" style={{ scale: heartScale }} className="relative w-full h-full overflow-visible">
            <defs>
              <linearGradient id="story-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <motion.path d={HEART} fill="url(#story-grad)" style={{ fillOpacity: fill }} />
            <motion.path
              d={HEART}
              fill="none"
              stroke="url(#story-grad)"
              strokeWidth={0.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: draw }}
            />
          </motion.svg>
        </div>

        <motion.div
          aria-hidden="true"
          className="font-display text-6xl md:text-7xl font-bold text-gradient tabular-nums leading-none"
        >
          <motion.span>{amountText}</motion.span>
        </motion.div>

        <div className="w-full max-w-xs h-2 rounded-full bg-surface-border overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ width: bar }}
            className="h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-pink"
          />
        </div>

        <div className="relative w-full max-w-xl h-36">
          <Caption p={p} range={[0, 0.04, 0.2, 0.3]} {...steps[0]} />
          <Caption p={p} range={[0.3, 0.38, 0.55, 0.65]} {...steps[1]} />
          <Caption p={p} range={[0.65, 0.73, 0.98, 1]} {...steps[2]} />
        </div>
      </div>
    </section>
  );
}
