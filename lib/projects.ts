import fs from "fs";
import path from "path";
import { imageSize } from "image-size";

/**
 * Drop-in content system.
 *
 * Every folder inside /public/work becomes a project:
 *   public/work/my-project/
 *     cover.jpg        <- used as the grid cover (falls back to first image)
 *     01.jpg 02.png …  <- shown on the project page, sorted by filename
 *     info.json        <- optional: { title, category, year, description, order }
 *
 * No info.json needed: the folder name becomes the title.
 */

const WORK_DIR = path.join(process.cwd(), "public", "work");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".svg"]);

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  order: number;
  cover: ProjectImage;
  images: ProjectImage[];
}

interface ProjectInfo {
  title?: string;
  category?: string;
  year?: string;
  description?: string;
  cover?: string;
  order?: number;
}

function titleFromSlug(slug: string): string {
  return slug
    .split(/[-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function readImage(dir: string, slug: string, file: string): ProjectImage | null {
  try {
    const buffer = fs.readFileSync(path.join(dir, file));
    const { width, height } = imageSize(buffer);
    if (!width || !height) return null;
    return { src: `/work/${slug}/${file}`, width, height };
  } catch {
    return null;
  }
}

export function getProjects(): Project[] {
  if (!fs.existsSync(WORK_DIR)) return [];

  const projects: Project[] = [];

  for (const slug of fs.readdirSync(WORK_DIR)) {
    const dir = path.join(WORK_DIR, slug);
    if (!fs.statSync(dir).isDirectory()) continue;

    let info: ProjectInfo = {};
    const infoPath = path.join(dir, "info.json");
    if (fs.existsSync(infoPath)) {
      try {
        info = JSON.parse(fs.readFileSync(infoPath, "utf8"));
      } catch {
        // A malformed info.json should never break the site.
      }
    }

    const files = fs
      .readdirSync(dir)
      .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    if (files.length === 0) continue;

    const coverFile =
      (info.cover && files.includes(info.cover) ? info.cover : undefined) ??
      files.find((f) => f.toLowerCase().startsWith("cover.")) ??
      files[0];

    const cover = readImage(dir, slug, coverFile);
    if (!cover) continue;

    const images = files
      .filter((f) => f !== coverFile)
      .map((f) => readImage(dir, slug, f))
      .filter((img): img is ProjectImage => img !== null);

    projects.push({
      slug,
      title: info.title ?? titleFromSlug(slug),
      category: info.category ?? "Graphic Design",
      year: info.year ?? "",
      description: info.description ?? "",
      order: info.order ?? 999,
      cover,
      // The project page shows the cover first, then the rest.
      images: [cover, ...images],
    });
  }

  return projects.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}
