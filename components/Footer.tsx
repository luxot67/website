"use client";

import { motion } from "framer-motion";

const FOOTER_LINKS = [
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "Contact", href: "mailto:hello@luxot.ai", external: false },
];

function FooterLink({ link }: { link: { label: string; href: string; external: boolean } }) {
  return (
    <motion.a
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -2 }}
      className="text-sm transition-colors duration-200"
      style={{ color: "var(--text-secondary)" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
    >
      {link.label}
    </motion.a>
  );
}

export default function Footer() {
  return (
    <footer className="relative px-6 py-12 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-6xl"
      >
        <div
          className="flex flex-col items-start justify-between gap-4 pt-8 sm:flex-row sm:items-center"
          style={{ borderTop: "1px solid var(--border-default)" }}
        >
          <div className="flex items-center gap-2">
            <motion.span
              className="text-base"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              ✦
            </motion.span>
            <p className="font-semibold" style={{ color: "var(--text-primary)" }}>LuxOT</p>
          </div>
          <nav className="flex items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <FooterLink key={link.label} link={link} />
            ))}
          </nav>
        </div>

        <div className="mt-6">
          <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
            © {new Date().getFullYear()} LuxOT. AI-Powered Accessibility.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
