"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setShow(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShow(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-50 p-4"
        >
          <div className="max-w-4xl mx-auto bg-surface-white rounded-2xl shadow-xl border border-surface-border p-5 md:p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              {/* Icon + Text */}
              <div className="flex items-start gap-4 flex-1">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-ink-dark font-medium mb-1">We use cookies</p>
                  <p className="text-ink-muted text-sm">
                    To improve your experience and understand how you use our site.{" "}
                    <Link href="/cookies" className="text-accent-violet hover:underline">
                      Learn more
                    </Link>
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 ml-14 md:ml-0">
                <button
                  onClick={decline}
                  className="px-5 py-2.5 text-sm font-medium text-ink-muted hover:text-ink-dark border border-surface-border rounded-xl hover:bg-surface-light transition-all"
                >
                  Decline
                </button>
                <button
                  onClick={accept}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-accent-cyan to-accent-violet rounded-xl hover:shadow-lg hover:scale-105 transition-all"
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
