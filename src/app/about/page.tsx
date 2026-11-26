"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { platformStats } from "@/lib/data";

const team = [
  {
    name: "Elena Petrova",
    role: "Founder & CEO",
    image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Marius Jonaitis",
    role: "Head of Operations",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Sofia Andersson",
    role: "Community Lead",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "David Chen",
    role: "Tech Director",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];

const milestones = [
  { year: "Step 1", title: "We talk first", desc: "Our team contacts you to agree on the cause and the amount." },
  { year: "Step 2", title: "You give", desc: "You complete your donation with us, using a payment option we confirm together." },
  { year: "Step 3", title: "You stay informed", desc: "We keep you updated on the cause you supported." },
];

export default function AboutPage() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const missionRef = useRef(null);
  const missionInView = useInView(missionRef, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-surface-light">
      {/* HERO - Full screen impact */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Volunteers working together"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/90 via-accent-cyan/80 to-accent-pink/90" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 right-20 w-96 h-96 bg-white/20 rounded-full blur-[100px]"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6"
            >
              🌍 Based in Lithuania, Helping Worldwide
            </motion.span>

            <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-8">
              We started with a{" "}
              <span className="relative inline-block">
                simple idea
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="absolute bottom-2 left-0 h-3 bg-accent-pink/60 -z-10"
                />
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
              People want to help, but they don't know if their money actually reaches anyone.
              So we built something transparent. No mystery fees. No corporate overhead. Just giving.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/causes"
                className="px-8 py-4 bg-white text-accent-violet font-bold text-lg rounded-full hover:bg-accent-pink hover:text-white transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Start Giving Today
              </Link>
              <Link
                href="#story"
                className="px-8 py-4 text-white font-semibold text-lg rounded-full border-2 border-white/40 hover:bg-white/20 transition-all"
              >
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS - Bold numbers */}
      <section ref={statsRef} className="relative py-16 bg-surface-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10"
          >
            {[
              { value: "€" + platformStats.raised.toLocaleString("en-US"), label: "Total Raised", color: "text-accent-cyan" },
              { value: platformStats.donors.toLocaleString("en-US"), label: "Donors", color: "text-accent-violet" },
              { value: String(platformStats.causes), label: "Causes", color: "text-accent-pink" },
              { value: String(platformStats.categories), label: "Categories", color: "text-accent-cyan" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className={`text-2xl sm:text-3xl md:text-4xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-ink-muted text-sm md:text-base font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* MISSION - Two column with image */}
      <section id="story" ref={missionRef} className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-sm font-bold text-accent-violet uppercase tracking-wider mb-4">
                How We Work
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-6 leading-tight">
                You give. We <span className="text-gradient">deliver</span>.
              </h2>
              <p className="text-ink-muted text-base mb-6 leading-relaxed">
                No vague promises. Before you give, we talk with you so you know exactly
                where your donation goes. Afterwards, we keep you updated on the cause you supported.
              </p>
              <p className="text-ink-muted text-base mb-8 leading-relaxed">
                Before you confirm, we explain how your donation is used and which fees apply,
                if any. You decide with all the information in hand.
              </p>

              <div className="flex flex-wrap gap-6">
                {[
                  { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", text: "Talk Before You Give" },
                  { icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z", text: "Full Transparency" },
                  { icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", text: "Personal Support" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent-cyan/10 flex items-center justify-center">
                      <svg className="w-4 h-4 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                      </svg>
                    </div>
                    <span className="text-ink-dark font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-accent-cyan/20 via-accent-violet/20 to-accent-pink/20 rounded-[40px] rotate-3" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Happy community"
                    width={600}
                    height={500}
                    className="object-cover w-full"
                  />
                </div>
              </div>

              {/* Floating card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-pink to-accent-violet flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-ink-dark">{platformStats.donors.toLocaleString("en-US")}</div>
                    <div className="text-sm text-ink-muted">Donors</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24 bg-surface-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-bold text-accent-pink uppercase tracking-wider mb-4">
              Our Approach
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-dark">
              Simple, <span className="text-gradient">Human</span>, Clear
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-cyan via-accent-violet to-accent-pink hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="bg-surface-light rounded-2xl p-6 inline-block">
                      <div className="text-3xl font-bold text-accent-violet mb-1">{milestone.year}</div>
                      <div className="text-xl font-semibold text-ink-dark mb-2">{milestone.title}</div>
                      <div className="text-ink-muted">{milestone.desc}</div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex w-6 h-6 rounded-full bg-white border-4 border-accent-violet shadow-lg z-10" />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-bold text-accent-cyan uppercase tracking-wider mb-4">
              The Team
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-dark mb-4">
              Real people, <span className="text-gradient">real mission</span>
            </h2>
            <p className="text-ink-muted text-base max-w-2xl mx-auto">
              We're a small team based in Vilnius. No fancy offices — just laptops, coffee, and a shared belief that giving shouldn't be complicated.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={350}
                    className="object-cover w-full aspect-[3/4] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-accent-violet/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-semibold text-ink-dark text-lg">{member.name}</h3>
                <p className="text-ink-muted">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA - Percutant */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/6646773/pexels-photo-6646773.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Community together"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-accent-pink/95 via-accent-violet/90 to-accent-cyan/95" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 mx-auto mb-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            >
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </motion.div>

            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Someone out there is waiting<br />for someone like you
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              It doesn't take a fortune. €10 buys school supplies for a child.
              €50 provides clean water for a week. Pick a cause and see where your money goes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/causes"
                className="px-8 py-4 bg-white text-accent-violet font-bold text-lg rounded-full hover:bg-accent-pink hover:text-white transition-all shadow-2xl hover:scale-105"
              >
                Find a Cause
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 text-white font-semibold text-lg rounded-full border-2 border-white/50 hover:bg-white/20 transition-all"
              >
                Ask Us Anything
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
