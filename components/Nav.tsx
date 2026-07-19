"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import DaisyMark from "./DaisyMark";
import SocialLinks from "./SocialLinks";
import AvailabilityTicker from "./AvailabilityTicker";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the overlay whenever navigation happens (adjust-state-during-render
  // pattern; avoids an effect + extra paint).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className="relative z-50 mx-auto mt-4 flex w-[min(100%-2rem,72rem)] items-center justify-between rounded-full border border-ink/10 bg-bg/70 px-5 py-2.5 backdrop-blur-xl"
      >
        <Link
          href="/"
          className="pressable flex items-center gap-2.5 text-ink"
          aria-label="Maya Shoukry, home"
        >
          <DaisyMark className="h-8 w-8 spin-slow" />
          <span className="text-sm font-extrabold tracking-tight max-sm:hidden">
            MAYA SHOUKRY
          </span>
        </Link>

        <AvailabilityTicker className="text-sm font-semibold text-ink max-md:hidden" />

        <div className="hidden items-center gap-6 sm:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="sweep-link text-sm font-semibold text-ink"
            >
              {link.label}
            </Link>
          ))}
          <SocialLinks />
        </div>

        <button
          type="button"
          className="pressable relative flex h-10 w-10 items-center justify-center sm:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ease-[var(--ease-out-strong)] ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ease-[var(--ease-out-strong)] ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-2xl transition-opacity duration-300 sm:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {LINKS.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="overflow-hidden py-2"
            tabIndex={open ? 0 : -1}
          >
            <span
              className={`block text-5xl font-extrabold tracking-tight text-ink transition-[transform,opacity] duration-500 ease-[var(--ease-out-strong)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
            >
              {link.label}
            </span>
          </Link>
        ))}
        <Link
          href="/#contact"
          onClick={() => setOpen(false)}
          className="overflow-hidden py-2"
          tabIndex={open ? 0 : -1}
        >
          <span
            className={`block text-5xl font-extrabold tracking-tight text-accent transition-[transform,opacity] duration-500 ease-[var(--ease-out-strong)] ${
              open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
            style={{ transitionDelay: open ? "220ms" : "0ms" }}
          >
            Get in touch
          </span>
        </Link>
        <div
          className={`mt-10 transition-[transform,opacity] duration-500 ease-[var(--ease-out-strong)] ${
            open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: open ? "300ms" : "0ms" }}
        >
          <SocialLinks size="lg" className={open ? "" : "pointer-events-none"} />
        </div>
      </div>
    </header>
  );
}
