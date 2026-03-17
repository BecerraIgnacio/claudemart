"use client";

import { useEffect, useRef } from "react";

export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let dots: { x: number; y: number; phase: number; speed: number }[] = [];
    let canvasW = 0;
    let canvasH = 0;

    const GAP = 18;
    const RADIUS = 1.2;

    function resize() {
      if (!canvas) return;
      const w = document.documentElement.clientWidth;
      const h = document.documentElement.scrollHeight;
      canvasW = w;
      canvasH = h;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots(w, h);
    }

    function buildDots(w: number, h: number) {
      dots = [];
      const cols = Math.ceil(w / GAP) + 2;
      const rows = Math.ceil(h / GAP) + 2;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          dots.push({
            x: i * GAP + (j % 2 === 0 ? 0 : GAP * 0.5),
            y: j * GAP,
            phase: Math.random() * Math.PI * 2,
            speed: 0.3 + Math.random() * 0.7,
          });
        }
      }
    }

    function draw(now: number) {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvasW, canvasH);

      const t = now / 1000;
      // Fade zone: dots are full opacity from y=0 to fadeStart,
      // then linearly fade to 0 by fadeEnd
      const vh = window.innerHeight;
      const fadeStart = vh * 0.15;
      const fadeEnd = vh * 0.80;

      for (const d of dots) {
        // Vertical fade factor
        let vFade = 1;
        if (d.y > fadeStart) {
          vFade = Math.max(0, 1 - (d.y - fadeStart) / (fadeEnd - fadeStart));
        }
        if (vFade <= 0) continue;

        const mod = (t * d.speed + d.phase) % 2;
        const lin = mod < 1 ? mod : 2 - mod;
        const alpha = (0.08 + 0.35 * lin) * vFade;

        if (alpha < 0.01) continue;

        ctx.beginPath();
        ctx.arc(d.x, d.y, RADIUS, 0, Math.PI * 2);

        if (alpha > 0.2) {
          const glow = (alpha - 0.2) / 0.23;
          ctx.shadowColor = `rgba(129, 140, 248, ${0.5 * glow})`;
          ctx.shadowBlur = 6 * glow;
        } else {
          ctx.shadowColor = "transparent";
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = `rgba(200, 200, 220, ${alpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
}
