"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { SVGProps, ReactElement } from "react";

type IconDef = {
  Icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
  x: string;
  y: string;
  size: number;
  delay: number;
  parallaxFactor: number;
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

function SparkleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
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

function CommandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

const ICONS: IconDef[] = [
  { Icon: FileIcon,    x: "8%",  y: "55%", size: 60, delay: 0,    parallaxFactor: 0.15 },
  { Icon: MicIcon,     x: "18%", y: "35%", size: 54, delay: 0.3,  parallaxFactor: 0.25 },
  { Icon: ScanIcon,    x: "34%", y: "22%", size: 50, delay: 0.6,  parallaxFactor: 0.35 },
  { Icon: CommandIcon, x: "52%", y: "18%", size: 46, delay: 0.9,  parallaxFactor: 0.4  },
  { Icon: SparkleIcon, x: "70%", y: "22%", size: 54, delay: 0.7,  parallaxFactor: 0.3  },
  { Icon: ShieldIcon,  x: "84%", y: "38%", size: 52, delay: 0.4,  parallaxFactor: 0.2  },
];

function FloatingIconBubble({ icon, index }: { icon: IconDef; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Parallax: each icon moves at a different rate as you scroll
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -200 * icon.parallaxFactor]
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.3, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: icon.delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="absolute"
      style={{
        left: icon.x,
        top: icon.y,
        transform: "translate(-50%, -50%)",
        y,
      }}
    >
      <motion.div
        animate={{
          y: [0, -10, 0, -6, 0],
          rotate: [0, 2, -2, 1, 0],
        }}
        transition={{
          duration: 6 + index * 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="glow-border flex items-center justify-center rounded-full"
        style={{
          width: icon.size,
          height: icon.size,
          background: "var(--bg-icon)",
          border: "1px solid var(--border-card)",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        }}
      >
        <icon.Icon
          style={{
            width: icon.size * 0.38,
            height: icon.size * 0.38,
            color: "var(--text-secondary)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function FloatingIcons() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {ICONS.map((icon, index) => (
        <FloatingIconBubble
          key={`floating-icon-${index}`}
          icon={icon}
          index={index}
        />
      ))}
    </div>
  );
}
