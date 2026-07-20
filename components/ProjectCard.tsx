import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  priority = false,
  arrowClass = "text-accent",
}: {
  project: Project;
  priority?: boolean;
  arrowClass?: string;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="work-card group block"
      aria-label={`${project.title}, ${project.category}`}
    >
      <div className="overflow-hidden rounded-2xl bg-surface">
        <Image
          src={project.cover.src}
          alt={`${project.title} cover`}
          width={project.cover.width}
          height={project.cover.height}
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-auto w-full"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          <span className="sweep-link">{project.title}</span>
          <span
            aria-hidden
            className={`ml-2 inline-block ${arrowClass} transition-transform duration-300 ease-[var(--ease-out-strong)] group-hover:translate-x-1 group-hover:-translate-y-0.5`}
          >
            <IconArrowUpRight className="h-[1em] w-[1em]" stroke={2.5} />
          </span>
        </h3>
        <p className="shrink-0 text-sm font-semibold text-muted">
          {project.category}
          {project.year ? `, ${project.year}` : ""}
        </p>
      </div>
    </Link>
  );
}
