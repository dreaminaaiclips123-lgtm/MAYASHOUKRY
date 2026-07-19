"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Custom cursor: an accent dot that springs after the pointer and swells
 * over interactive elements. Hidden by default; the `custom-cursor` class
 * (added only on non-reduced-motion fine-pointer devices) reveals it and
 * hides the native cursor via globals.css.
 */
export default function CursorDot() {
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 38, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 38, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.documentElement.classList.add("custom-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target;
      setHovering(
        target instanceof Element &&
          !!target.closest("a, button, [role='button']")
      );
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-[100] -ml-2 -mt-2 h-4 w-4 rounded-full border-2 border-accent-ink/50 bg-accent"
      style={{ x: sx, y: sy }}
      animate={{ scale: pressed ? 1.6 : hovering ? 3 : 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    />
  );
}
