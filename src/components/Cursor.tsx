"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

export default function Cursor() {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const rx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.3 });
  const ry = useSpring(y, { stiffness: 520, damping: 42, mass: 0.3 });
  const hx = useSpring(x, { stiffness: 60, damping: 20 });
  const hy = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches || reduce) return;
    setFine(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      setHover(!!t?.closest("a, button, [role='button'], input, textarea, select, summary"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [reduce, x, y]);

  if (!fine) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: hx, y: hy }}
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-40 -mt-40 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14)_0%,transparent_65%)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: rx, y: ry }}
        className="pointer-events-none fixed left-0 top-0 z-[110] -ml-5 -mt-5 h-10 w-10 mix-blend-difference"
      >
        <motion.div
          animate={{ scale: hover ? 1.8 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="h-full w-full rounded-full border-2 border-white"
        />
      </motion.div>
    </>
  );
}
