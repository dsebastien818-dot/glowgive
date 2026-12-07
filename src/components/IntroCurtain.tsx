"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useIntro } from "./IntroProvider";

const HEART =
  "M16 28.8C5.6 20.4 2 15.2 2 10.4c0-4.4 3.2-7.6 7.2-7.6 2.4 0 4.8 1.2 6.8 3.6 2-2.4 4.4-3.6 6.8-3.6 4 0 7.2 3.2 7.2 7.6 0 4.8-3.6 10-14 18.4z";

export default function IntroCurtain() {
  const { phase, setPhase } = useIntro();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const draw = useMotionValue(0);
  const fill = useMotionValue(0);
  const pct = useTransform(draw, (v) => `${Math.round(v * 100)}%`);

  useEffect(() => {
    if (phase !== "playing" || started.current) return;
    started.current = true;
    const html = document.documentElement;
    html.style.overflow = "hidden";

    (async () => {
      await animate(draw, 1, { duration: 1.5, ease: [0.65, 0, 0.35, 1] });
      await animate(fill, 1, { duration: 0.45 });
      await new Promise((r) => setTimeout(r, 200));
      setPhase("revealing");
      if (ref.current) {
        await animate(ref.current, { clipPath: "inset(0% 0% 100% 0%)" }, { duration: 0.95, ease: [0.76, 0, 0.24, 1] });
      }
      html.style.overflow = "";
      try {
        sessionStorage.setItem("gg-intro", "1");
      } catch {}
      setPhase("done");
    })();
  }, [phase, draw, fill, setPhase]);

  useEffect(() => () => {
    document.documentElement.style.overflow = "";
  }, []);

  if (phase === "done" || pathname !== "/") return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="gg-intro fixed inset-0 z-[100] bg-ink-dark flex flex-col items-center justify-center"
    >
      {phase !== "pending" && (
        <>
          <svg viewBox="0 0 32 32" className="w-28 h-28 overflow-visible">
            <motion.path d={HEART} fill="#ffc21a" style={{ fillOpacity: fill }} />
            <motion.path
              d={HEART}
              fill="none"
              stroke="#ffc21a"
              strokeWidth={0.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: draw }}
            />
          </svg>
          <p className="mt-6 font-display text-3xl font-extrabold text-white tracking-tight">
            Glow<span className="text-accent-sun">Give</span>
          </p>
          <motion.span className="absolute bottom-8 right-8 font-display text-sm text-white/60 tabular-nums">
            {pct}
          </motion.span>
        </>
      )}
    </div>
  );
}
