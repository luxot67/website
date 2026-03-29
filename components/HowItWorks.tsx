"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactElement, SVGProps } from "react";

type Step = {
  number: string;
  label: string;
  detail: string;
  Icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
};

function InputIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h10" />
      <path d="M4 17h6" />
      <circle cx="18" cy="17" r="2" />
    </svg>
  );
}

function ProcessIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M5 12a7 7 0 0 1 12-4" />
      <path d="M19 12a7 7 0 0 1-12 4" />
      <path d="M17 8h3V5" />
      <path d="M7 16H4v3" />
    </svg>
  );
}

function OutputIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M4 12h13" />
      <path d="M13 7l5 5-5 5" />
      <path d="M4 6v12" />
    </svg>
  );
}

const steps: Step[] = [
  { number: "01", label: "Input", detail: "Voice or Chat", Icon: InputIcon },
  { number: "02", label: "Process", detail: "AI + RAG System", Icon: ProcessIcon },
  { number: "03", label: "Output", detail: "Smart Response", Icon: OutputIcon },
];

function ConnectorLine() {
  return (
    <div className="hidden items-center md:flex md:px-2">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-[2px] w-12 origin-left"
        style={{
          background: "linear-gradient(90deg, var(--text-accent), var(--border-default))",
        }}
      />
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: "var(--text-accent)" }}>
        <path d="M3 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function StepCard({ step, index }: { step: Step; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="card-interactive glow-border flex w-full flex-col items-center rounded-2xl p-8 text-center"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-card)",
      }}
    >
      {/* Animated icon with pulse */}
      <motion.div
        className="relative mb-5 inline-flex items-center justify-center rounded-full p-3.5"
        style={{ background: "var(--bg-icon)", border: "1px solid var(--border-card)" }}
      >
        {/* Animated pulse ring */}
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ border: "2px solid var(--text-accent)" }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
        />
        <step.Icon className="h-5 w-5" style={{ color: "var(--text-secondary)" }} />
      </motion.div>

      <motion.span
        className="text-xs font-bold tracking-widest uppercase"
        style={{ color: "var(--text-accent)" }}
      >
        {step.number}
      </motion.span>
      <p className="mt-1 text-xs tracking-wider uppercase" style={{ color: "var(--text-tertiary)" }}>
        {step.label}
      </p>
      <p className="mt-3 text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
        {step.detail}
      </p>
    </motion.div>
  );
}

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={sectionRef} className="relative px-6 py-28 sm:px-10 lg:px-16" id="how-it-works">
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ y: bgY, background: "var(--gradient-section)" }}
      />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold tracking-widest uppercase" style={{ color: "var(--text-accent)" }}>
            Workflow
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl" style={{ color: "var(--text-primary)" }}>
            How It Works
          </h2>
        </motion.div>

        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-0">
          {steps.map((step, index) => (
            <div key={step.label} className="flex items-center">
              <StepCard step={step} index={index} />
              {index < steps.length - 1 && <ConnectorLine />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
