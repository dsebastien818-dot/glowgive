"use client";

import { motion, AnimatePresence } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import Image from "next/image";

const faqs = [
  {
    question: "How do I know my donation is being used properly?",
    answer: "Every donation is tracked and reported. You'll receive regular updates on how your contribution is being used, including photos, progress reports, and impact metrics. We partner only with verified organizations that undergo rigorous vetting.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit and debit cards (Visa, Mastercard, American Express), PayPal, bank transfers, and Apple Pay. All transactions are processed through secure, encrypted payment systems.",
  },
  {
    question: "Can I make a recurring donation?",
    answer: "Yes! You can set up monthly, quarterly, or annual recurring donations. This helps causes plan ahead and ensures consistent support. You can modify or cancel your recurring donation at any time from your account dashboard.",
  },
  {
    question: "Is my donation tax-deductible?",
    answer: "In most cases, yes. GlowGive is a registered non-profit organization, and donations may be tax-deductible depending on your country's tax laws. We provide donation receipts for all contributions that you can use for tax purposes.",
  },
  {
    question: "How much of my donation goes to the cause?",
    answer: "98% of every donation goes directly to the cause. We keep our operational costs minimal at just 2%, which covers payment processing fees and platform maintenance. We believe in maximum impact for every euro donated.",
  },
  {
    question: "Can I donate anonymously?",
    answer: "Absolutely. During the donation process, you can choose to remain anonymous. Your name won't appear on the public donor list, though we'll still need your information for the donation receipt.",
  },
  {
    question: "How do I choose which cause to support?",
    answer: "Browse our causes by category (Environment, Education, Health, Animals, Humanitarian) or use the search function. Each cause page includes detailed information, progress updates, and how your donation will be used.",
  },
  {
    question: "What happens if a cause reaches its funding goal?",
    answer: "When a cause reaches its goal, we stop accepting new donations for that specific campaign. If you've set up recurring donations, we'll notify you and ask if you'd like to redirect your support to a similar cause.",
  },
  {
    question: "Can I get a refund on my donation?",
    answer: "Due to the nature of charitable giving, we generally cannot process refunds once a donation has been made. However, if you believe there was an error or unauthorized transaction, please contact our support team within 48 hours.",
  },
  {
    question: "How can I volunteer or get more involved?",
    answer: "Beyond donating, you can volunteer your time and skills, spread the word on social media, or become a fundraiser for causes you care about. Visit our About page or Contact us to learn about volunteer opportunities.",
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
              Wondering where your money goes? How we pick causes? Whether it's tax-deductible?
              Click around — we've covered the basics.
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
                className="inline-flex items-center gap-2 text-accent-violet font-semibold hover:text-accent-flame transition-colors"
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
