import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowRight } from "@tabler/icons-react";
import type { Metadata } from "next";
import { getProject, getProjects } from "@/lib/projects";
import Reveal from "@/components/Reveal";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description || `${project.title}, ${project.category} by Maya Shoukry.`,
    openGraph: { images: [project.cover.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="px-5 pt-32 sm:px-10 sm:pt-40">
      <header>
        <p className="hero-fade text-base font-semibold text-muted">
          {project.category}
          {project.year ? `, ${project.year}` : ""}
        </p>
        <h1 className="mt-3 text-[clamp(2.75rem,9vw,6rem)] font-extrabold leading-[0.95] tracking-tight">
          <span className="hero-line">
            <span style={{ "--d": "60ms" } as React.CSSProperties}>
              {project.title}
            </span>
          </span>
        </h1>
        {project.description && (
          <p
            className="hero-fade mt-6 max-w-2xl text-lg font-medium leading-relaxed text-muted sm:text-xl"
            style={{ "--d": "350ms" } as React.CSSProperties}
          >
            {project.description}
          </p>
        )}
      </header>

      <div className="mt-14 flex flex-col gap-8 sm:mt-20">
        {project.images.map((image, i) => (
          <Reveal
            key={image.src}
            variant="tilt"
            tilt={i % 2 === 0 ? -2.5 : 2.5}
            rest={0}
          >
            <div className="overflow-hidden rounded-2xl bg-surface">
              <Image
                src={image.src}
                alt={`${project.title}, image ${i + 1}`}
                width={image.width}
                height={image.height}
                priority={i === 0}
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        ))}
      </div>

      {next && next.slug !== project.slug && (
        <Reveal className="mt-24">
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col items-start justify-between gap-6 rounded-[2rem] border-2 border-ink/15 p-8 sm:flex-row sm:items-center sm:p-12"
          >
            <div>
              <p className="text-base font-semibold text-muted">Next project</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
                {next.title}
              </p>
            </div>
            <span
              aria-hidden
              className="rounded-full bg-accent p-5 leading-none text-accent-ink transition-transform duration-300 ease-[var(--ease-out-strong)] group-hover:translate-x-2"
            >
              <IconArrowRight className="h-7 w-7" stroke={2.5} />
            </span>
          </Link>
        </Reveal>
      )}
    </article>
  );
}
