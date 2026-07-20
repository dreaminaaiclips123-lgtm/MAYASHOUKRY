"use client";

import { useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";

/**
 * Contact form. Submissions POST to Formspree, which delivers them to
 * Maya's inbox. If the endpoint is ever cleared, the form falls back to
 * opening the visitor's mail app pre-filled.
 */
const FORM_ENDPOINT = "https://formspree.io/f/xdaqgwlv";
const EMAIL = "mayashoukryy@gmail.com";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.name.trim()) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      next.email = "That email doesn't look right.";
    if (!data.message.trim()) next.message = "Tell Maya a little about the project.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Project inquiry from ${data.name}`);
      const body = encodeURIComponent(
        `Hi Maya!\n\n${data.message}\n\nFrom: ${data.name}\nEmail: ${data.email}\nLooking for: ${data.kind}`
      );
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-[2rem] border-2 border-ink/15 px-6 py-16 text-center sm:py-24">
        <p className="text-4xl font-extrabold tracking-tight text-accent sm:text-6xl">
          Thank you!
        </p>
        <p className="mx-auto mt-4 max-w-md text-lg font-medium text-muted">
          {FORM_ENDPOINT
            ? "Your message is on its way. Maya will get back to you soon."
            : "Your mail app should be open with everything filled in. Just hit send!"}
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border-2 border-ink/20 bg-surface px-4 py-3 text-base font-medium text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";
  const labelCls = "mb-2 block text-sm font-extrabold uppercase tracking-wide text-ink";
  const errCls = "mt-2 text-sm font-semibold text-pink";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[2rem] border-2 border-ink/15 p-6 sm:p-12">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>
            Name
          </label>
          <input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Your name" className={field} />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>
            Email
          </label>
          <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} />
          {errors.email && <p className={errCls}>{errors.email}</p>}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="cf-kind" className={labelCls}>
          What do you need?
        </label>
        <select id="cf-kind" name="kind" defaultValue="Branding" className={field}>
          <option>Branding</option>
          <option>Posters</option>
          <option>Social media</option>
          <option>Merch</option>
          <option>Something else</option>
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="cf-message" className={labelCls}>
          The project
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          placeholder="What are we making? Timelines, ideas, links, anything helps."
          className={`${field} resize-y`}
        />
        {errors.message && <p className={errCls}>{errors.message}</p>}
      </div>

      {status === "error" && (
        <p className={errCls}>
          Something went wrong sending that. Please try again, or email {EMAIL} directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="pressable mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-lg font-extrabold text-accent-ink disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send it"}
        <IconArrowUpRight aria-hidden className="h-5 w-5" stroke={2.75} />
      </button>
    </form>
  );
}
