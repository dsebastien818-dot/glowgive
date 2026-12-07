"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Monthly Donor",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "GlowGive made it so easy to find causes I care about. I've been donating monthly for a year now and love seeing the impact updates!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "First-time Donor",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "The transparency is incredible. I can see exactly where my money goes. That's what convinced me to donate.",
    rating: 5,
  },
  {
    name: "Emma Williams",
    role: "Volunteer & Donor",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "I started as a volunteer and now I donate regularly. The team at GlowGive truly cares about making a difference.",
    rating: 5,
  },
  {
    name: "David Martinez",
    role: "Corporate Partner",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "Our company partnered with GlowGive for our CSR initiatives. The reporting and impact tracking exceeded our expectations.",
    rating: 5,
  },
  {
    name: "Lisa Anderson",
    role: "Monthly Donor",
    avatar: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "I've tried other platforms, but GlowGive's user experience is unmatched. Donating takes just 30 seconds!",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Recurring Donor",
    avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "The variety of causes is amazing. From education to wildlife, I've found projects that align perfectly with my values.",
    rating: 5,
  },
  {
    name: "Sophie Brown",
    role: "Student Donor",
    avatar: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "Even as a student with a limited budget, I can contribute €10 and know it makes a real difference. Love this platform!",
    rating: 5,
  },
  {
    name: "Robert Taylor",
    role: "Retired Teacher",
    avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "After retiring, I wanted to give back. GlowGive connected me with education projects that remind me why I became a teacher.",
    rating: 5,
  },
  {
    name: "Maria Garcia",
    role: "Healthcare Worker",
    avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "The medical supply fund resonated with me. Knowing hospitals in crisis get help because of my donation is incredibly rewarding.",
    rating: 5,
  },
  {
    name: "Thomas Lee",
    role: "Tech Professional",
    avatar: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "The tech skills for youth program caught my attention. Helping underprivileged kids learn coding is investing in the future.",
    rating: 5,
  },
  {
    name: "Anna Kowalski",
    role: "Environmental Activist",
    avatar: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "Finally, a platform where I can trust that my donations actually help the environment. The clean water projects are life-changing.",
    rating: 5,
  },
  {
    name: "Chris Davis",
    role: "Small Business Owner",
    avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150",
    text: "I donate a portion of my business profits through GlowGive. My customers love knowing their purchases help those in need.",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="bg-surface-white rounded-2xl p-6 border border-surface-border hover:shadow-soft transition-all"
    >
      <StarRating rating={testimonial.rating} />
      <p className="text-ink-muted my-4 leading-relaxed">"{testimonial.text}"</p>
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <div className="font-semibold text-ink-dark">{testimonial.name}</div>
          <div className="text-sm text-ink-light">{testimonial.role}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Happy community"
          fill
          className="object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-light via-surface-white to-surface-light" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-accent-flame uppercase tracking-wider mb-4">
            From Our Donors
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-6">
            People like you <span className="text-gradient">made this happen</span>
          </h2>
          <p className="text-ink-muted text-base max-w-2xl mx-auto">
            Real stories from real donors. No scripts, no actors — just folks who decided to help.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={i} />
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-gradient-to-r from-accent-cyan to-accent-violet rounded-3xl text-white"
        >
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "15K+", label: "Happy Donors" },
            { value: "98%", label: "Would Recommend" },
            { value: "50K+", label: "Reviews" },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold">{stat.value}</div>
              <div className="text-white/80 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
