"use client";

import { useEffect, useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import ContactForm from "./ContactForm";

/**
 * The big "Get in touch" block, restored: clicking it drops down the
 * contact form (smooth grid-rows collapse). Nav links to /#contact
 * auto-open it.
 */
export default function FooterContact() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#contact") setOpen(true);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="contact-form-panel"
        className="cta-fill pressable group block w-full rounded-[2rem] border-2 border-ink/15 px-6 py-16 text-center sm:py-24"
      >
        <span className="block text-lg font-semibold text-muted transition-colors duration-300 group-hover:text-accent-ink/70">
          Have a project in mind?
        </span>
        <span className="mt-2 block text-[clamp(3rem,9vw,6rem)] font-extrabold leading-none tracking-tight">
          Get in touch
          <span
            aria-hidden
            className={`ml-3 inline-block transition-transform duration-300 ease-[var(--ease-out-strong)] ${
              open
                ? "rotate-90"
                : "group-hover:translate-x-2 group-hover:-translate-y-2"
            }`}
          >
            <IconArrowUpRight className="h-[0.85em] w-[0.85em]" stroke={2.5} />
          </span>
        </span>
      </button>

      <div
        id="contact-form-panel"
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-strong)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-8" inert={!open ? true : undefined}>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
