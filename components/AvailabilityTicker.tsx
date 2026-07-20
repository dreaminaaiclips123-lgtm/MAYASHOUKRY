import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

/**
 * Vertical text ticker (the cityyboys-style "gigs" line): rolls between
 * "Available for commissions" and "Get in touch". The whole thing is the
 * mailto CTA. Pure CSS animation; static first line under reduced motion.
 */
export default function AvailabilityTicker({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Link
      href="/#contact"
      className={`group flex items-center gap-2 ${className}`}
      aria-label="Available for commissions. Go to the contact form."
    >
      <span aria-hidden className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      <span aria-hidden className="ticker h-[1.4em] overflow-hidden">
        <span className="ticker-roll block">
          <span className="block h-[1.4em] leading-[1.4em]">
            Available for commissions
          </span>
          <span className="block h-[1.4em] leading-[1.4em] text-accent">
            Get in touch{" "}
            <IconArrowUpRight
              className="inline h-[1em] w-[1em] align-[-0.15em]"
              stroke={2.5}
            />
          </span>
          <span className="block h-[1.4em] leading-[1.4em]">
            Available for commissions
          </span>
        </span>
      </span>
    </Link>
  );
}
