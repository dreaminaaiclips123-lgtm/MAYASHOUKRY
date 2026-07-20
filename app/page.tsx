import Link from "next/link";
import { getProjects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import DaisyField from "@/components/DaisyField";
import HeroParallax from "@/components/HeroParallax";
import ScrambleName from "@/components/ScrambleName";
import Image from "next/image";
import { IconArrowDown } from "@tabler/icons-react";

// Sticker tilts for the work grid: enter-tilt and resting-tilt per position.
const TILTS = [
  { tilt: -4, rest: -1.2 },
  { tilt: 3.5, rest: 1 },
  { tilt: 3, rest: 0.9 },
  { tilt: -3.5, rest: -0.8 },
  { tilt: -3, rest: 1.1 },
  { tilt: 4, rest: -1 },
];

const ARROWS = ["text-pink", "text-orange", "text-accent", "text-leaf", "text-grape"];

export default function Home() {
  const projects = getProjects();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <DaisyField className="absolute inset-0 h-full w-full" />
        <HeroParallax>
          <div className="pointer-events-none relative flex min-h-[100dvh] flex-col justify-center px-5 pt-24 sm:px-10">
            <h1 className="pointer-events-auto text-[clamp(4rem,15vw,9rem)] font-extrabold leading-[0.95] tracking-tight">
              <ScrambleName lines={["MAIZY"]} accentLine={0} />
            </h1>

            <div
              className="hero-fade mt-8 max-w-xl"
              style={{ "--d": "500ms" } as React.CSSProperties}
            >
              <p className="text-lg font-medium leading-relaxed text-muted sm:text-xl">
                Graphic designer making loud, joyful, hand-made-feeling
                things: branding, posters, and everything in between.
              </p>
              <Link
                href="/#work"
                className="pressable pointer-events-auto mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-base font-extrabold text-accent-ink"
              >
                See the work
                <IconArrowDown aria-hidden className="h-5 w-5" stroke={2.75} />
              </Link>
            </div>
          </div>
        </HeroParallax>
      </section>

      <Marquee />

      {/* ---------- Work ---------- */}
      <section id="work" className="scroll-mt-24 px-5 pt-24 sm:px-10 sm:pt-32">
        <Reveal>
          <h2 className="max-w-3xl text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-none tracking-tight">
            Selected work
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12 md:gap-y-28">
          {projects.map((project, i) => {
            const wide = i % 4 === 0 || i % 4 === 3;
            const t = TILTS[i % TILTS.length];
            return (
              <Reveal
                key={project.slug}
                variant="tilt"
                tilt={t.tilt}
                rest={t.rest}
                delay={(i % 2) * 80}
                className={`${
                  wide ? "md:col-span-7" : "md:col-span-5"
                } ${i % 2 === 1 ? "md:mt-24" : ""}`}
              >
                <ProjectCard
                  project={project}
                  priority={i < 2}
                  arrowClass={ARROWS[i % ARROWS.length]}
                />
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------- About: the one deliberate color-block page-turn ---------- */}
      <section id="about" className="scroll-mt-0 mt-28 sm:mt-40">
        <div className="bg-cream px-5 py-24 text-accent-ink sm:px-10 sm:py-36">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
            <Reveal
              variant="tilt"
              tilt={-5}
              rest={-2}
              className="mx-auto w-56 sm:w-72 md:col-span-4"
            >
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-3 -rotate-3 rounded-[2rem] bg-pink"
                />
                <Image
                  src="/about/maya.png"
                  alt="Maya Shoukry, black and white portrait, mid-laugh"
                  width={800}
                  height={800}
                  className="relative rounded-[1.75rem]"
                  sizes="(max-width: 768px) 224px, 288px"
                />
              </div>
            </Reveal>
            <div className="md:col-span-7 md:col-start-6">
              <Reveal>
                <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-none tracking-tight">
                  Hiii, I&apos;m Maya{" "}
                  <span className="text-pink">:)</span>
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-8 text-lg font-semibold leading-relaxed sm:text-xl">
                  I&apos;m a graphic designer who really loves to experiment
                  and create. I work across branding, visual design,
                  illustration and much more. Art has always been part of how
                  I move through the world; it shapes the way I think, feel,
                  and make things.
                </p>
                <p className="mt-6 text-lg font-semibold leading-relaxed opacity-70 sm:text-xl">
                  This space is a mix of finished projects, small experiments,
                  and things I&apos;m still figuring out. Thanks for passing
                  by!
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
