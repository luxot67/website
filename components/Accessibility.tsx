"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const points = [
  {
    title: "Visually Impaired Users",
    description: "Designed from the ground up for users with visual impairments.",
    icon: "👁️",
  },
  {
    title: "Voice-first Interaction",
    description: "Natural speech is the primary input — no complex menus or gestures needed.",
    icon: "🎙️",
  },
  {
    title: "Real-time Assistance",
    description: "Instant responses powered by on-device AI processing.",
    icon: "⚡",
  },
  {
    title: "Works Offline",
    description: "Full functionality without an internet connection. Privacy by default.",
    icon: "🔒",
  },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 flex-shrink-0" style={{ color: "var(--text-accent)" }}>
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}

function AccessibilityPoint({ point, index }: { point: typeof points[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30, y: 10 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ scale: 1.02, x: 4 }}
      className="card-interactive flex gap-4 rounded-xl p-5"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-card)",
      }}
    >
      <div className="flex-shrink-0 pt-0.5">
        <CheckIcon />
      </div>
      <div>
        <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
          {point.title}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {point.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Accessibility() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const containerScale = useTransform(scrollYProgress, [0, 0.3], [0.95, 1]);
  const containerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section ref={sectionRef} className="px-6 py-28 sm:px-10 lg:px-16" id="accessibility">
      <motion.div
        style={{ scale: containerScale, opacity: containerOpacity }}
        className="mx-auto max-w-6xl"
      >
        <div
          className="rounded-3xl p-8 sm:p-12"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-card)",
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-widest uppercase"
            style={{ color: "var(--text-accent)" }}
          >
            Accessibility Focus
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Technology that prioritizes{" "}
            <span className="text-gradient-animated">independence</span>{" "}
            and confidence.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-2xl text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            LuxOT is designed for users who need fast, dependable assistance across digital and physical environments.
          </motion.p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {points.map((item, index) => (
              <AccessibilityPoint key={item.title} point={item} index={index} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
