"use client";

import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from "motion/react";
import { useRef } from "react";

const words = "Every gift is a hand held out. Together, strangers become a community that refuses to look away.".split(" ");
const accent = new Set(["refuses", "to", "look", "away."]);

function Word({ word, p, range }: { word: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.15, 1]);
  const y = useTransform(p, range, [10, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.28em] ${accent.has(word) ? "text-gradient" : "text-ink-dark"}`}
    >
      {word}{" "}
    </motion.span>
  );
}

export default function MissionReveal() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });

  return (
    <section ref={ref} className="py-24 md:py-36 bg-surface-white">
      <p className="max-w-4xl mx-auto px-6 font-display text-3xl md:text-5xl font-bold leading-tight text-center">
        {words.map((w, i) =>
          reduce ? (
            <span key={i} className={`inline-block mr-[0.28em] ${accent.has(w) ? "text-gradient" : "text-ink-dark"}`}>
              {w}{" "}
            </span>
          ) : (
            <Word key={i} word={w} p={scrollYProgress} range={[i / words.length, (i + 1.5) / words.length]} />
          )
        )}
      </p>
    </section>
  );
}
