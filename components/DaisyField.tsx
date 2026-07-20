"use client";

import { useEffect, useRef } from "react";

/**
 * A field of small daisies that scatter away from the cursor and spring back.
 * Canvas-based so hundreds of marks stay 60fps; daisies are pre-rendered
 * sprites and only transform (translate/rotate) per frame.
 */
export default function DaisyField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Queried per-event, not once at mount: emulation modes and external
    // display changes can flip these after load.
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    interface Particle {
      hx: number;
      hy: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      angle: number;
      baseAngle: number;
      scale: number;
      sprite: number;
    }

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    const pointer = { x: -9999, y: -9999 };

    // Pre-render sprites: daisies, 4-point stars, and dots, so the field
    // reads as scattered print-shop confetti rather than daisy wallpaper.
    const SPRITE = 64;
    const blank = () => {
      const off = document.createElement("canvas");
      off.width = off.height = SPRITE;
      return { off, c: off.getContext("2d")! };
    };
    const makeDaisy = (color: string) => {
      const { off, c } = blank();
      c.translate(SPRITE / 2, SPRITE / 2);
      c.fillStyle = color;
      for (let i = 0; i < 6; i++) {
        c.save();
        c.rotate((i * Math.PI) / 3);
        c.beginPath();
        c.ellipse(0, -SPRITE * 0.28, SPRITE * 0.11, SPRITE * 0.24, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
      c.beginPath();
      c.arc(0, 0, SPRITE * 0.11, 0, Math.PI * 2);
      c.globalCompositeOperation = "destination-out";
      c.fill();
      return off;
    };
    const makeStar = (color: string) => {
      const { off, c } = blank();
      c.translate(SPRITE / 2, SPRITE / 2);
      c.fillStyle = color;
      const R = SPRITE * 0.42;
      const r = SPRITE * 0.09;
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const rad = i % 2 === 0 ? R : r;
        c[i === 0 ? "moveTo" : "lineTo"](Math.cos(a) * rad, Math.sin(a) * rad);
      }
      c.closePath();
      c.fill();
      return off;
    };
    const makeDot = (color: string) => {
      const { off, c } = blank();
      c.translate(SPRITE / 2, SPRITE / 2);
      c.fillStyle = color;
      c.beginPath();
      c.arc(0, 0, SPRITE * 0.13, 0, Math.PI * 2);
      c.fill();
      return off;
    };

    const ink = "rgba(243, 240, 232, 0.13)";
    const sprites = [
      makeDaisy(ink),
      makeStar(ink),
      makeDot(ink),
      makeDaisy("rgba(239, 241, 35, 0.4)"),
      makeStar("rgba(233, 66, 122, 0.5)"),
      makeDaisy("rgba(242, 115, 29, 0.45)"),
      makeStar("rgba(106, 92, 240, 0.55)"),
      makeDot("rgba(46, 143, 78, 0.55)"),
    ];
    // Index per particle: mostly ink shapes, sparse colored ones.
    const pickSprite = (n: number) => {
      if (n % 13 === 3) return 3 + ((n * 7) % 5); // colored, rotating hue
      return n % 3; // ink daisy / star / dot
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = width < 640 ? 104 : 92;
      particles = [];
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      let n = 0;
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          // Offset alternate rows and add jitter so the grid feels hand-placed.
          const jx = (Math.sin(n * 12.9898) * 0.5 + 0.5) * 18 - 9;
          const jy = (Math.sin(n * 78.233) * 0.5 + 0.5) * 18 - 9;
          const hx = col * gap + (r % 2 ? gap / 2 : 0) + jx;
          const hy = r * gap + jy;
          particles.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            angle: 0,
            baseAngle: ((n * 37) % 360) * (Math.PI / 180),
            scale: 0.42 + ((n * 7919) % 100) / 100 * 0.5,
            sprite: pickSprite(n),
          });
          n++;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        const sprite = sprites[p.sprite];
        const size = SPRITE * p.scale * 0.6;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.baseAngle + p.angle);
        ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
        ctx.restore();
      }
    };

    const RADIUS = 150;

    const step = () => {
      let settled = true;
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < RADIUS && d > 0.001) {
          const force = ((RADIUS - d) / RADIUS) * 3.2;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
        // Spring home + damping.
        p.vx += (p.hx - p.x) * 0.06;
        p.vy += (p.hy - p.y) * 0.06;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;
        const disp = Math.hypot(p.x - p.hx, p.y - p.hy);
        p.angle = disp * 0.04 * (p.sprite % 2 === 0 ? 1 : -1);
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || disp > 0.5) settled = false;
      }
      draw();
      if (settled && pointer.x === -9999) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(step);
    };

    const wake = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };

    // The scatter is driven by the user's own gesture (mouse, touch drag, or
    // tap), so it runs even under reduced motion — it's feedback, not ambient.
    const setPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      wake();
    };
    const onMove = (e: PointerEvent) => {
      // Mouse needs a real hover-capable pointer; touch/pen always count.
      if (e.pointerType === "mouse" && !finePointerMq.matches) return;
      setPointer(e);
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      wake();
    };
    // Touch: a tap bursts the field under the finger; lifting springs it back.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") setPointer(e);
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") onLeave();
    };
    // Scroll: brush the whole field with the scroll velocity so phones get
    // a reaction from the natural gesture (dragging the page).
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (!dy) return;
      const push = Math.max(-2.4, Math.min(2.4, dy * 0.07));
      for (const p of particles) {
        p.vy -= push * (0.5 + p.scale * 0.7);
        p.vx += push * 0.3 * Math.sin(p.hx * 0.045 + p.hy * 0.03);
      }
      wake();
    };

    build();
    draw();

    const onResize = () => {
      build();
      draw();
    };
    window.addEventListener("resize", onResize);

    // Listen on window so the field reacts even under overlaying hero text.
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none ${className ?? ""}`}
    />
  );
}
