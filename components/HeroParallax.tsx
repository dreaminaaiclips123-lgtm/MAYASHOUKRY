"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/**
 * Wraps hero content: as the user scrolls past, the content drifts up
 * slightly slower than the page and fades, so leaving the hero feels
 * like a page peeling away.
 */
export default function HeroParallax({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  if (reduce) {
    return <div ref={ref}>{children}</div>;
  }

  return (
    <div ref={ref}>
      <motion.div style={{ y: yText, opacity }}>{children}</motion.div>
    </div>
  );
}
