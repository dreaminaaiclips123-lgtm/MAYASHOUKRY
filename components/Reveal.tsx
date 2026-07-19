"use client";

import { useEffect, useRef } from "react";

// Reveal on first viewport entry. "fade" rises softly; "tilt" is the
// sticker treatment: clipped + rotated, springing straight into place.
export default function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "fade",
  tilt,
  rest,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: "fade" | "tilt";
  tilt?: number;
  rest?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style: Record<string, string> = {};
  if (delay) style["--d"] = `${delay}ms`;
  if (tilt !== undefined) style["--tilt"] = `${tilt}deg`;
  if (rest !== undefined) style["--rest"] = `${rest}deg`;

  return (
    <div
      ref={ref}
      className={`${variant === "tilt" ? "reveal-tilt" : "reveal"} ${className}`}
      style={Object.keys(style).length ? (style as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
