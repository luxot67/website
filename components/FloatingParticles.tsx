"use client";

import { useEffect, useRef, useCallback } from "react";
import { useTheme } from "./ThemeProvider";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  pulseSpeed: number;
  pulsePhase: number;
}

const LIGHT_COLORS = [
  "rgba(66, 133, 244, 0.5)",
  "rgba(234, 67, 53, 0.35)",
  "rgba(251, 188, 4, 0.4)",
  "rgba(52, 168, 83, 0.35)",
  "rgba(138, 43, 226, 0.3)",
];

const DARK_COLORS = [
  "rgba(99, 160, 255, 0.6)",
  "rgba(255, 100, 80, 0.4)",
  "rgba(255, 210, 60, 0.45)",
  "rgba(80, 200, 120, 0.4)",
  "rgba(180, 100, 255, 0.5)",
];

const PARTICLE_COUNT = 35;

function createParticle(canvasW: number, canvasH: number, colors: string[]): Particle {
  return {
    x: Math.random() * canvasW,
    y: Math.random() * canvasH,
    size: Math.random() * 3.5 + 1,
    speedX: (Math.random() - 0.5) * 0.35,
    speedY: (Math.random() - 0.5) * 0.35,
    opacity: Math.random() * 0.5 + 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
    pulseSpeed: Math.random() * 0.02 + 0.005,
    pulsePhase: Math.random() * Math.PI * 2,
  };
}

function updateParticle(p: Particle, canvasW: number, canvasH: number, time: number): void {
  p.x += p.speedX;
  p.y += p.speedY;
  p.opacity = 0.2 + Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3;

  if (p.x < -10) p.x = canvasW + 10;
  if (p.x > canvasW + 10) p.x = -10;
  if (p.y < -10) p.y = canvasH + 10;
  if (p.y > canvasH + 10) p.y = -10;
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle): void {
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  ctx.fillStyle = p.color;
  ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
  ctx.fill();

  // Soft glow
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
  ctx.fillStyle = p.color;
  ctx.globalAlpha = Math.max(0, p.opacity * 0.15);
  ctx.fill();

  ctx.globalAlpha = 1;
}

function drawConnections(ctx: CanvasRenderingContext2D, particles: Particle[]): void {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = particles[i].color;
        ctx.globalAlpha = (1 - dist / 120) * 0.08;
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }
}

export default function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const { theme } = useTheme();

  const initParticles = useCallback((w: number, h: number) => {
    const colors = theme === "dark" ? DARK_COLORS : LIGHT_COLORS;
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () =>
      createParticle(w, h, colors)
    );
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
    }

    resize();
    window.addEventListener("resize", resize);

    function animate() {
      if (!canvas || !ctx) return;
      timeRef.current += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particlesRef.current) {
        updateParticle(p, canvas.width, canvas.height, timeRef.current);
        drawParticle(ctx, p);
      }

      drawConnections(ctx, particlesRef.current);
      rafRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: "var(--particle-opacity)" }}
      aria-hidden="true"
    />
  );
}
