"use client";

import { useRef, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactElement, SVGProps } from "react";

type Feature = {
  title: string;
  description: string;
  Icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
};

function MicIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0" />
      <path d="M12 17v4" />
      <path d="M8.5 21h7" />
    </svg>
  );
}

function FileIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

function ScanIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M4 8V5a1 1 0 0 1 1-1h3" />
      <path d="M20 8V5a1 1 0 0 0-1-1h-3" />
      <path d="M4 16v3a1 1 0 0 0 1 1h3" />
      <path d="M20 16v3a1 1 0 0 1-1 1h-3" />
      <path d="M7 12h10" />
    </svg>
  );
}

function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M12 3l7 3v5c0 5-2.8 8-7 10-4.2-2-7-5-7-10V6z" />
      <path d="M9.5 12l2 2 3-3" />
    </svg>
  );
}

const features: Feature[] = [
  {
    title: "Voice Interaction",
    description: "Hands-free control using speech-to-text and text-to-speech for a truly accessible experience.",
    Icon: MicIcon,
  },
  {
    title: "Document Intelligence",
    description: "Ask questions from PDFs, documents, and websites using AI-powered understanding.",
    Icon: FileIcon,
  },
  {
    title: "Real-world Reading",
    description: "Read and understand text from images and your surroundings using advanced OCR.",
    Icon: ScanIcon,
  },
  {
    title: "Offline AI",
    description: "Runs locally with privacy-first architecture. Your data stays on your device.",
    Icon: ShieldIcon,
  },
];

function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty("--mouse-x", `${x}%`);
  e.currentTarget.style.setProperty("--mouse-y", `${y}%`);
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      className="card-interactive glow-border group rounded-2xl p-7"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-card)",
      }}
    >
      {/* Animated icon */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="mb-5 inline-flex items-center justify-center rounded-full p-3.5"
        style={{
          background: "var(--bg-icon)",
          border: "1px solid var(--border-card)",
        }}
      >
        <feature.Icon className="h-5 w-5" style={{ color: "var(--text-secondary)" }} />
      </motion.div>

      <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
        {feature.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {feature.description}
      </p>

      {/* Hover arrow indicator */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="mt-4 flex items-center gap-1 text-sm font-medium opacity-0 transition-opacity group-hover:opacity-100"
        style={{ color: "var(--text-accent)" }}
      >
        Learn more
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 7h8M8 4l3 3-3 3" />
        </svg>
      </motion.div>
    </motion.article>
  );
}

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const titleX = useTransform(scrollYProgress, [0, 0.3], [-30, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section ref={sectionRef} className="relative px-6 py-28 sm:px-10 lg:px-16" id="features">
      {/* Parallax background gradient */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          y: bgY,
          background: "var(--gradient-section)",
        }}
      />

      <div className="mx-auto max-w-6xl">
        <motion.div
          style={{ x: titleX, opacity: titleOpacity }}
          className="mb-14 max-w-2xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-3 text-sm font-semibold tracking-widest uppercase"
            style={{ color: "var(--text-accent)" }}
          >
            Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--text-primary)" }}
          >
            Built for seamless interaction
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Intelligent assistance designed to feel immediate, calm, and deeply reliable.
          </motion.p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
