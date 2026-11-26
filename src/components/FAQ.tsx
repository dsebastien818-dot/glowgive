"use client";

import { motion, AnimatePresence } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import Image from "next/image";

const faqs = [
  {
    question: "How does donating work?",
    answer: "Pick a cause, choose an amount and send us a donation request with your contact details. A member of our team then contacts you to confirm the details and complete the donation with you.",
  },
  {
    question: "Why do I talk to someone before paying?",
    answer: "We want you to know exactly where your money goes before you give. During the conversation we confirm the cause, the amount and the payment options available to you.",
  },
  {
    question: "How do I know where my donation goes?",
    answer: "Before you confirm, our team explains how your donation will be used. After your gift, we keep you informed about the cause you supported.",
  },
  {
    question: "Are there fees?",
    answer: "We tell you clearly which fees apply, if any, before you confirm anything. You are never asked to pay before you have this information.",
  },
  {
    question: "Is my donation tax-deductible?",
    answer: "It depends on your country and on the organisation that receives the funds. Ask us when we contact you and we will explain what applies to your situation.",
  },
  {
    question: "Can I donate anonymously?",
    answer: "Yes, just tell our team when they contact you. We will explain what information we still need to keep for administrative purposes.",
  },
  {
    question: "How do I choose which cause to support?",
    answer: "Browse our causes by category (Environment, Education, Health, Animals, Humanitarian). Each cause page explains the project and how your donation helps.",
  },
  {
    question: "How can I volunteer or get more involved?",
    answer: "Beyond donating, you can spread the word or offer your time and skills. Get in touch through our Contact page and we will tell you how you can help.",
  },
];

function FAQItem({ faq, index, isOpen, onToggle }: {
  faq: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-surface-border last:border-0"
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="font-semibold text-ink-dark group-hover:text-accent-violet transition-colors pr-8">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
            isOpen ? "bg-accent-violet text-white" : "bg-surface-muted text-ink-muted"
          }`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-ink-muted leading-relaxed pr-16">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 bg-surface-light overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Image + Info */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-24"
          >
            <span className="inline-block text-sm font-bold text-accent-cyan uppercase tracking-wider mb-4">
              Got Questions?
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-6">
              We've got{" "}
              <span className="text-gradient">answers</span>
            </h2>
            <p className="text-ink-muted text-base mb-8">
              Wondering how a donation works? What happens after you send a request?
              Here are the basics.
            </p>

            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Person getting help"
                width={500}
                height={350}
                className="object-cover w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent-violet/30 to-transparent" />
            </div>

            {/* Contact card */}
            <div className="mt-8 p-6 bg-surface-white rounded-2xl border border-surface-border">
              <h3 className="font-semibold text-ink-dark mb-2">Still have questions?</h3>
              <p className="text-ink-muted text-sm mb-4">Our support team is here to help you 24/7.</p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-accent-violet font-semibold hover:text-accent-pink transition-colors"
              >
                Contact Support
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right: FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-surface-white rounded-3xl p-8 border border-surface-border"
          >
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
