"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";

export type IntroPhase = "pending" | "playing" | "revealing" | "done";

const IntroContext = createContext<{
  phase: IntroPhase;
  setPhase: (p: IntroPhase) => void;
  ready: boolean;
}>({ phase: "done", setPhase: () => {}, ready: true });

export const useIntro = () => useContext(IntroContext);

export default function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("pending");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("gg-intro") === "1";
    } catch {}
    setPhase(pathname === "/" && !reduce && !seen ? "playing" : "done");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ready = phase === "revealing" || phase === "done";

  return <IntroContext.Provider value={{ phase, setPhase, ready }}>{children}</IntroContext.Provider>;
}
