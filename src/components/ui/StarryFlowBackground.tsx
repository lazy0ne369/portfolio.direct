import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  depth: number;
}

interface FlowRibbon {
  x: number;
  y: number;
  speed: number;
  amp: number;
  freq: number;
  phase: number;
  length: number;
  width: number;
  color: string;
  alpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

const STAR_COLORS = ['#F1F0EB', '#F1F0EB', '#F1F0EB', '#D4AD7C', '#E5C18F', '#A4B5A0'];
const FLOW_COLORS = [
  '196, 154, 101', // champagne
  '212, 173, 124', // champagne-hover
  '164, 181, 160', // sage
  '241, 240, 235', // warm off-white
];

export function StarryFlowBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Seed starry night
    const starCount = Math.min(150, Math.max(85, Math.floor((width * height) / 11000)));
    const stars: Star[] = Array.from({ length: starCount }, () => {
      const depth = 0.25 + Math.random() * 0.75;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: (0.45 + Math.random() * 1.45) * depth,
        alpha: 0.22 + Math.random() * 0.65,
        twinkleSpeed: 0.6 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        depth,
      };
    });

    // Seed flowing celestial ribbons
    const ribbonCount = width < 768 ? 14 : 24;
    const ribbons: FlowRibbon[] = Array.from({ length: ribbonCount }, (_, i) => ({
      x: Math.random() * width,
      y: ((i + 0.5) / ribbonCount) * height + (Math.random() - 0.5) * 80,
      speed: 0.28 + Math.random() * 0.48,
      amp: 28 + Math.random() * 58,
      freq: 0.0022 + Math.random() * 0.0024,
      phase: Math.random() * Math.PI * 2,
      length: 140 + Math.random() * 200,
      width: 0.7 + Math.random() * 1.15,
      color: FLOW_COLORS[i % FLOW_COLORS.length],
      alpha: 0.06 + Math.random() * 0.11,
    }));

    let shooter: ShootingStar | null = null;
    let nextShooterAt = performance.now() + 4500 + Math.random() * 4000;
    let scrollY = window.scrollY;
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);

    let frameId = 0;
    let paused = false;
    const onVisibility = () => {
      paused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const start = performance.now();

    const drawFrame = (now: number) => {
      const t = (now - start) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle deep-night celestial flow ribbons
      for (const r of ribbons) {
        if (!reduced) {
          r.x += r.speed;
          if (r.x - r.length > width + 60) {
            r.x = -60;
            r.y = Math.random() * height;
          }
        }

        const parallaxY = ((r.y - scrollY * 0.08) % (height + 120) + (height + 120)) % (height + 120) - 60;
        const segments = 24;
        const headX = r.x;
        const tailX = r.x - r.length;

        const grad = ctx.createLinearGradient(tailX, parallaxY, headX, parallaxY);
        grad.addColorStop(0, `rgba(${r.color}, 0)`);
        grad.addColorStop(0.55, `rgba(${r.color}, ${r.alpha})`);
        grad.addColorStop(1, `rgba(${r.color}, 0)`);

        ctx.beginPath();
        for (let s = 0; s <= segments; s++) {
          const frac = s / segments;
          const px = tailX + frac * r.length;
          const py =
            parallaxY +
            Math.sin(px * r.freq + t * 0.55 + r.phase) * r.amp +
            Math.cos(px * r.freq * 0.5 - t * 0.35 + r.phase) * (r.amp * 0.35);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = r.width;
        ctx.stroke();
      }

      // 2. Twinkling starry night with subtle scroll parallax
      for (const star of stars) {
        const twinkle = reduced ? 1 : 0.65 + 0.35 * Math.sin(t * star.twinkleSpeed + star.phase);
        const yWrapped =
          ((star.y - scrollY * star.depth * 0.14) % height + height) % height;

        ctx.globalAlpha = star.alpha * twinkle;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, yWrapped, star.r, 0, Math.PI * 2);
        ctx.fill();

        // Soft halo on brighter stars
        if (star.r > 1.25) {
          ctx.globalAlpha = star.alpha * twinkle * 0.22;
          ctx.beginPath();
          ctx.arc(star.x, yWrapped, star.r * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // 3. Occasional subtle champagne shooting star
      if (!reduced) {
        if (!shooter && now >= nextShooterAt) {
          shooter = {
            x: Math.random() * width * 0.75,
            y: Math.random() * height * 0.35,
            vx: 6.5 + Math.random() * 2.5,
            vy: 3.1 + Math.random() * 1.6,
            life: 0,
            maxLife: 58,
            length: 95 + Math.random() * 55,
          };
          nextShooterAt = now + 7000 + Math.random() * 6000;
        }

        if (shooter) {
          shooter.x += shooter.vx;
          shooter.y += shooter.vy;
          shooter.life += 1;
          const progress = shooter.life / shooter.maxLife;
          const fade = Math.sin(progress * Math.PI);

          const mag = Math.hypot(shooter.vx, shooter.vy);
          const tx = shooter.x - (shooter.vx / mag) * shooter.length;
          const ty = shooter.y - (shooter.vy / mag) * shooter.length;

          const sg = ctx.createLinearGradient(tx, ty, shooter.x, shooter.y);
          sg.addColorStop(0, 'rgba(212, 173, 124, 0)');
          sg.addColorStop(0.75, `rgba(212, 173, 124, ${0.42 * fade})`);
          sg.addColorStop(1, `rgba(241, 240, 235, ${0.85 * fade})`);

          ctx.strokeStyle = sg;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(shooter.x, shooter.y);
          ctx.stroke();

          if (shooter.life >= shooter.maxLife) shooter = null;
        }
      }
    };

    if (reduced) {
      drawFrame(performance.now());
    } else {
      const loop = (now: number) => {
        if (!paused) drawFrame(now);
        frameId = window.requestAnimationFrame(loop);
      };
      frameId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="starry-flow-bg" aria-hidden="true" />;
}
