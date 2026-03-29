"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

const TYPING_PHRASES = [
  "AI-powered accessibility.",
  "Voice-first interaction.",
  "Document intelligence.",
  "Real-world reading.",
];

const TYPING_SPEED = 60;
const DELETE_SPEED = 30;
const PAUSE_AFTER_TYPING = 2400;
const PAUSE_AFTER_DELETE = 350;

function useTypingAnimation(phrases: string[]) {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      if (displayText.length < currentPhrase.length) {
        return { next: currentPhrase.substring(0, displayText.length + 1), delay: TYPING_SPEED, deleting: false, nextPhrase: phraseIndex };
      }
      return { next: displayText, delay: PAUSE_AFTER_TYPING, deleting: true, nextPhrase: phraseIndex };
    }

    if (displayText.length > 0) {
      return { next: displayText.substring(0, displayText.length - 1), delay: DELETE_SPEED, deleting: true, nextPhrase: phraseIndex };
    }

    return { next: "", delay: PAUSE_AFTER_DELETE, deleting: false, nextPhrase: (phraseIndex + 1) % phrases.length };
  }, [displayText, phraseIndex, isDeleting, phrases]);

  useEffect(() => {
    const result = tick();
    const timeout = setTimeout(() => {
      setDisplayText(result.next);
      setIsDeleting(result.deleting);
      setPhraseIndex(result.nextPhrase);
    }, result.delay);
    return () => clearTimeout(timeout);
  }, [tick]);

  return displayText;
}

function useMouseParallax() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setPosition({ x, y });
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return position;
}

export default function Hero() {
  const typedText = useTypingAnimation(TYPING_PHRASES);
  const mouse = useMouseParallax();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-24 sm:px-10 lg:px-16"
    >
      {/* Animated aurora gradient background — parallax layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          y: bgY,
          background: "var(--gradient-hero)",
        }}
      />

      {/* Mouse-reactive radial glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700"
        style={{
          background: `radial-gradient(600px circle at ${50 + mouse.x * 15}% ${50 + mouse.y * 15}%, var(--vignette), transparent 50%)`,
        }}
      />

      {/* Floating icon bubbles — parallax built in */}
      <FloatingIcons />

      {/* Main hero content — parallax on scroll */}
      <motion.div
        style={{ y: heroTextY, opacity: heroOpacity, scale: heroScale }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        {/* Brand badge with pulse ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8 flex items-center gap-2.5"
        >
          {/* Pulse ring behind logo */}
          <span className="absolute -inset-4 rounded-full opacity-0 animate-[pulse-ring_3s_ease-out_infinite]" style={{ border: "2px solid var(--text-accent)" }} />

          <motion.span
            className="text-2xl"
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
          >
            ✦
          </motion.span>
          <span className="text-xl font-semibold tracking-tight" style={{ color: "var(--text-primary)" }}>
            LuxOT
          </span>
        </motion.div>

        {/* Main headline with staggered word reveal */}
        <motion.h1
          className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.5rem]"
          style={{ color: "var(--text-primary)" }}
        >
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            Experience accessibility
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-gradient-animated block"
          >
            reimagined
          </motion.span>
        </motion.h1>

        {/* Typing subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex h-10 items-center justify-center text-xl font-normal sm:text-2xl"
          style={{ color: "var(--text-secondary)" }}
        >
          <span>{typedText}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.55, repeat: Infinity, repeatType: "reverse" }}
            className="ml-0.5 inline-block h-6 w-[2px] align-middle"
            style={{ background: "var(--text-accent)" }}
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col gap-4 sm:flex-row"
        >
          <motion.a
            href="#features"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full px-9 text-sm font-semibold tracking-wide transition-shadow duration-400"
            style={{
              background: "var(--bg-btn-primary)",
              color: "var(--text-btn-primary)",
              boxShadow: "var(--shadow-card)",
            }}
            id="hero-cta-primary"
          >
            {/* Shimmer sweep on hover */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Get Started</span>
          </motion.a>
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#how-it-works")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex h-14 items-center justify-center rounded-full px-9 text-sm font-semibold tracking-wide transition-all duration-300"
            style={{
              background: "var(--bg-btn-secondary)",
              color: "var(--text-btn-secondary)",
            }}
            id="hero-cta-secondary"
          >
            Explore use cases
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ opacity: heroOpacity }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-medium tracking-wider uppercase" style={{ color: "var(--text-tertiary)" }}>
            Scroll
          </span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <rect x="1" y="1" width="14" height="22" rx="7" stroke="var(--text-tertiary)" strokeWidth="1.5" />
            <motion.circle
              cx="8" r="2"
              fill="var(--text-tertiary)"
              animate={{ cy: [8, 14, 8] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
