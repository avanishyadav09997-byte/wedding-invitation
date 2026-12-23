import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

/**
 * Subtle golden & blush palace fireworks canvas overlay for the Reception illustration.
 */
export function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let particles: Particle[] = [];
    let lastBurst = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };

    const colors = ['#ffe194', '#ffb76b', '#f9a8a8', '#fff3d6', '#e6b85c'];

    const spawnBurst = (cx?: number, cy?: number) => {
      const x = cx ?? canvas.width * (0.2 + Math.random() * 0.6);
      const y = cy ?? canvas.height * (0.14 + Math.random() * 0.28);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 26;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
        const speed = 0.7 + Math.random() * 1.9;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.011,
          color,
          size: 1.4 + Math.random() * 1.6,
        });
      }
    };

    resize();
    spawnBurst(canvas.width * 0.3, canvas.height * 0.24);
    spawnBurst(canvas.width * 0.7, canvas.height * 0.2);

    const loop = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (now - lastBurst > 1750) {
        spawnBurst();
        lastBurst = now;
      }

      particles = particles.filter((p) => p.alpha > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.018;
        p.alpha -= p.decay;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
