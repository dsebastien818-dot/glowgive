"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

const stats = [
  { value: 50000, suffix: "+", label: "Donations", display: "50K+" },
  { value: 2500000, prefix: "€", suffix: "", label: "Raised", display: "€2.5M" },
  { value: 120, suffix: "+", label: "Causes", display: "120+" },
  { value: 98, suffix: "%", label: "Satisfaction", display: "98%" },
];

function AnimatedNumber({ target, display }: { target: number; display: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [current, setCurrent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isInView || done) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let count = 0;

    const timer = setInterval(() => {
      count++;
      setCurrent(Math.min(Math.round(increment * count), target));
      if (count >= steps) {
        clearInterval(timer);
        setDone(true);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target, done]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return Math.round(num / 1000) + "K";
    return num.toString();
  };

  // Si l'animation est terminée, afficher le display final
  if (done) {
    return (
      <span ref={ref} className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
        {display}
      </span>
    );
  }

  return (
    <span ref={ref} className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
      {formatNumber(current)}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Team hands together"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent-violet/95 via-accent-cyan/90 to-accent-pink/95" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <AnimatedNumber target={stat.value} display={stat.display} />
              <p className="text-white/80 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
