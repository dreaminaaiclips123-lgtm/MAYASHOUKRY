"use client";

import { useEffect, useRef } from "react";

/**
 * cityboys-style kinetic name: letters periodically flip through random
 * glyphs (tinted in her poster palette) before settling back. Also fires
 * per-letter on hover. Static under prefers-reduced-motion.
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789*#?!&%✳✶✦";
const TINTS = [
  "var(--color-pink)",
  "var(--color-orange)",
  "var(--color-cream)",
  "var(--color-leaf)",
  "var(--color-grape)",
];

export default function ScrambleName({
  lines,
  accentLine = -1,
}: {
  lines: string[];
  accentLine?: number;
}) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const busyRef = useRef<Set<HTMLElement>>(new Set());

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const letters = [...root.querySelectorAll<HTMLElement>("[data-letter]")];
    const timeouts = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timeouts.delete(t);
        fn();
      }, ms);
      timeouts.add(t);
    };

    const scramble = (el: HTMLElement, flips = 5) => {
      if (busyRef.current.has(el)) return;
      busyRef.current.add(el);
      const original = el.dataset.letter!;
      let i = 0;
      const tick = () => {
        if (i < flips) {
          el.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          el.style.color = TINTS[Math.floor(Math.random() * TINTS.length)];
          i++;
          later(tick, 70);
        } else {
          el.textContent = original;
          el.style.color = "";
          busyRef.current.delete(el);
        }
      };
      tick();
    };

    // Entrance wave, left to right, after the hero rise settles.
    letters.forEach((el, i) => later(() => scramble(el, 4), 1100 + i * 55));

    // Ambient loop: every couple of seconds one random letter flips.
    const interval = setInterval(() => {
      const el = letters[Math.floor(Math.random() * letters.length)];
      scramble(el, 4 + Math.floor(Math.random() * 3));
    }, 2200);

    // Hover scrambles the letter under the pointer.
    const onOver = (e: Event) => {
      const t = e.target;
      if (t instanceof HTMLElement && t.dataset.letter) scramble(t, 4);
    };
    root.addEventListener("pointerover", onOver);

    return () => {
      clearInterval(interval);
      timeouts.forEach(clearTimeout);
      root.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <span ref={rootRef}>
      {lines.map((line, li) => (
        <span key={li} className="hero-line">
          <span
            className={li === accentLine ? "text-accent" : undefined}
            style={{ "--d": `${80 + li * 100}ms` } as React.CSSProperties}
          >
            {line.split("").map((ch, ci) => (
              <span
                key={ci}
                data-letter={ch}
                className="inline-block transition-colors duration-150"
              >
                {ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
