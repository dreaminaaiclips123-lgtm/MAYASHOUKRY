import Link from "next/link";
import DaisyMark from "@/components/DaisyMark";

export default function NotFound() {
  return (
    <section className="flex min-h-[100dvh] flex-col items-center justify-center px-5 text-center">
      <DaisyMark className="h-20 w-20 text-accent" />
      <h1 className="mt-8 text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-none tracking-tight">
        Nothing here!
      </h1>
      <p className="mt-4 max-w-md text-lg font-medium text-muted">
        This page doesn&apos;t exist, or the project moved somewhere else.
      </p>
      <Link
        href="/"
        className="pressable mt-8 rounded-full bg-accent px-7 py-3.5 text-base font-extrabold text-accent-ink"
      >
        Back home
      </Link>
    </section>
  );
}
