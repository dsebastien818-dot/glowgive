"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";

const presetAmounts = [10, 25, 50, 100, 250];

export default function DonateForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(null);
  };

  const currentAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  return (
    <section id="donate" className="py-24 bg-surface-light">
      <div className="max-w-xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-4">
            Make Your <span className="text-gradient">Donation</span>
          </h2>
          <p className="text-ink-muted">
            Choose an amount and make a real difference
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-surface-white p-8 rounded-2xl border border-surface-border shadow-soft"
        >
          {/* Preset amounts */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-ink-base mb-3">Select Amount</label>
            <div className="grid grid-cols-5 gap-3">
              {presetAmounts.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleAmountClick(amount)}
                  className={`py-3 rounded-xl font-semibold transition-all duration-200 ${
                    selectedAmount === amount
                      ? "bg-accent-cyan text-white shadow-accent"
                      : "bg-surface-muted text-ink-base border border-surface-border hover:border-accent-cyan/50"
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          {/* Custom amount */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-ink-base mb-2">Or enter custom amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-light font-semibold">$</span>
              <input
                type="number"
                value={customAmount}
                onChange={handleCustomChange}
                onFocus={() => setFocused("custom")}
                onBlur={() => setFocused(null)}
                placeholder="Enter amount"
                className={`w-full pl-10 pr-4 py-4 bg-surface-muted border rounded-xl text-ink-dark placeholder-ink-light outline-none transition-all duration-200 ${
                  focused === "custom" ? "border-accent-cyan ring-2 ring-accent-cyan/20" : "border-surface-border"
                }`}
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-ink-base mb-2">Your Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              className={`w-full px-4 py-4 bg-surface-muted border rounded-xl text-ink-dark placeholder-ink-light outline-none transition-all duration-200 ${
                focused === "email" ? "border-accent-violet ring-2 ring-accent-violet/20" : "border-surface-border"
              }`}
            />
          </div>

          {/* Summary */}
          {currentAmount > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-6 p-4 bg-accent-cyan/5 rounded-xl border border-accent-cyan/20"
            >
              <div className="flex justify-between items-center">
                <span className="text-ink-muted">Your donation</span>
                <span className="text-2xl font-bold text-accent-cyan">${currentAmount}</span>
              </div>
            </motion.div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={currentAmount <= 0}
            className="relative w-full py-4 bg-accent-cyan text-white font-bold text-lg rounded-xl transition-all duration-200 hover:bg-accent-cyan/90 hover:shadow-accent disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden"
          >
            {/* Shimmer effect */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative">Donate ${currentAmount || "..."}</span>
          </button>

          {/* Trust badges */}
          <div className="mt-6 flex justify-center gap-6 text-xs text-ink-light">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Verified
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              100% goes to cause
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
