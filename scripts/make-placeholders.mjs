// One-off generator for placeholder project images.
// Real work replaces these: drop images into public/work/<project>/ and delete the placeholders.
// Run: node scripts/make-placeholders.mjs
import sharp from "sharp";
import fs from "fs";
import path from "path";

const grain = `
  <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.6 0.6 0.6 0 0"/></filter>
  <rect width="100%" height="100%" filter="url(#g)" opacity="0.14"/>`;

const daisy = (cx, cy, r, fill) => {
  const petals = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 * Math.PI) / 180;
    petals.push(
      `<ellipse cx="${cx + Math.cos(a) * r}" cy="${cy + Math.sin(a) * r}" rx="${r * 0.62}" ry="${r * 0.38}"
        transform="rotate(${i * 60} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r})" fill="${fill}"/>`
    );
  }
  return petals.join("") + `<circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="${fill}" opacity="0.55"/>`;
};

const T = (x, y, size, fill, text, extra = "") =>
  `<text x="${x}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-weight="900"
    font-size="${size}" fill="${fill}" ${extra}>${text}</text>`;

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}${grain}</svg>`;

const projects = {
  "moonbean-branding": {
    info: { title: "Moonbean Branding", category: "Branding", year: "2025", order: 1,
      description: "Identity for a late-night coffee brand: a sleepy moon mascot, hand-lettered wordmark, stickers and cup design." },
    images: [
      ["cover.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#1b2a6b"/>
        <circle cx="${w * 0.72}" cy="${h * 0.24}" r="150" fill="#f5edd8"/>
        <circle cx="${w * 0.66}" cy="${h * 0.21}" r="150" fill="#1b2a6b"/>
        <path d="M100 ${h * 0.62} q ${w * 0.25} -120 ${w * 0.5} 0 t ${w * 0.45} -40" stroke="#f0b23e" stroke-width="26" fill="none" stroke-linecap="round"/>
        ${T(90, h * 0.82, 170, "#f5edd8", "MOON")}
        ${T(90, h * 0.93, 170, "#f0b23e", "BEAN")}
      `)],
      ["02.png", 1600, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#f5edd8"/>
        <circle cx="${w * 0.28}" cy="${h * 0.5}" r="260" fill="#1b2a6b"/>
        <circle cx="${w * 0.36}" cy="${h * 0.44}" r="260" fill="#f5edd8"/>
        ${T(w * 0.52, h * 0.56, 120, "#1b2a6b", "sleepy")}
        ${T(w * 0.52, h * 0.68, 120, "#f0b23e", "coffee")}
      `)],
      ["03.png", 1600, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#f0b23e"/>
        <rect x="${w * 0.3}" y="${h * 0.18}" width="${w * 0.4}" height="${h * 0.64}" rx="40" fill="#f5edd8"/>
        <path d="M${w * 0.38} ${h * 0.4} h${w * 0.24} M${w * 0.38} ${h * 0.5} h${w * 0.24} M${w * 0.38} ${h * 0.6} h${w * 0.16}"
          stroke="#1b2a6b" stroke-width="18" stroke-linecap="round"/>
      `)],
    ],
  },
  posters: {
    info: { title: "Posters", category: "Print", year: "2024 to 2025", order: 2,
      description: "An ongoing personal poster practice: riso textures, found imagery, experimental type, one poster at a time." },
    images: [
      ["cover.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#e9427a"/>
        <rect x="0" y="${h * 0.55}" width="${w}" height="${h * 0.45}" fill="#f2731d"/>
        <circle cx="${w * 0.5}" cy="${h * 0.52}" r="230" fill="#fbe8d8" opacity="0.92"/>
        ${T(70, 190, 150, "#fbe8d8", "SPOOKY")}
        ${T(70, h - 90, 150, "#e9427a", "SEASON")}
      `)],
      ["02.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#12351f"/>
        ${daisy(w * 0.5, h * 0.42, 190, "#d8e33c")}
        ${T(80, h * 0.85, 120, "#d8e33c", "KOMOREBI")}
      `)],
      ["03.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#f5f120"/>
        ${T(60, 220, 200, "#141414", "SYNC")}
        <circle cx="${w * 0.68}" cy="${h * 0.55}" r="200" fill="#4a3bd9"/>
        <circle cx="${w * 0.42}" cy="${h * 0.62}" r="140" fill="#e9427a"/>
        ${T(60, h - 80, 96, "#141414", "CAIRO 2025")}
      `)],
      ["04.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#c22f2f"/>
        <rect x="60" y="60" width="${w - 120}" height="${h - 120}" fill="none" stroke="#f1e6d0" stroke-width="10"/>
        ${daisy(w * 0.5, h * 0.4, 160, "#141414")}
        ${T(80, h * 0.8, 140, "#f1e6d0", "DAMNATION")}
      `)],
    ],
  },
  "social-media": {
    info: { title: "Social Media", category: "Art Direction", year: "2025", order: 3,
      description: "Feeds with a personality: campaign visuals, carousels and templates that stay playful without losing the brand." },
    images: [
      ["cover.png", 1200, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#3ba7a0"/>
        <rect x="${w * 0.12}" y="${h * 0.12}" width="${w * 0.55}" height="${h * 0.55}" rx="30" fill="#f1e6d0"/>
        <rect x="${w * 0.4}" y="${h * 0.4}" width="${w * 0.48}" height="${h * 0.48}" rx="30" fill="#e9427a"/>
        ${T(w * 0.16, h * 0.34, 90, "#141414", "say it")}
        ${T(w * 0.46, h * 0.7, 90, "#f1e6d0", "louder")}
      `)],
      ["02.png", 1200, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#f2731d"/>
        <circle cx="${w * 0.3}" cy="${h * 0.3}" r="130" fill="#fbe8d8"/>
        <circle cx="${w * 0.7}" cy="${h * 0.66}" r="200" fill="#12351f"/>
        ${T(w * 0.14, h * 0.88, 110, "#12351f", "carousel 01")}
      `)],
      ["03.png", 1200, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#141414"/>
        ${daisy(w * 0.7, h * 0.3, 120, "#f5f120")}
        ${T(80, h * 0.8, 130, "#f5f120", "grid, but fun")}
      `)],
    ],
  },
  "goblin-tees": {
    info: { title: "Goblin T-Shirts", category: "Merch", year: "2024", order: 4,
      description: "A mischievous little goblin, screen-printed. Apparel graphics drawn by hand and made to be worn loud." },
    images: [
      ["cover.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#2e8f4e"/>
        <circle cx="${w * 0.5}" cy="${h * 0.38}" r="210" fill="#141414"/>
        <circle cx="${w * 0.42}" cy="${h * 0.34}" r="34" fill="#f5f120"/>
        <circle cx="${w * 0.58}" cy="${h * 0.34}" r="34" fill="#f5f120"/>
        <path d="M${w * 0.4} ${h * 0.45} q ${w * 0.1} 70 ${w * 0.2} 0" stroke="#f5f120" stroke-width="16" fill="none" stroke-linecap="round"/>
        ${T(90, h * 0.85, 160, "#f5f120", "GOBLIN")}
      `)],
      ["02.png", 1600, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#f1e6d0"/>
        <path d="M${w * 0.32} ${h * 0.2} h${w * 0.36} l60 90 v${h * 0.5} h-${w * 0.48} v-${h * 0.5} z" fill="#2e8f4e"/>
        <circle cx="${w * 0.5}" cy="${h * 0.5}" r="110" fill="#141414"/>
        ${T(w * 0.1, h * 0.92, 80, "#141414", "front print")}
      `)],
    ],
  },
  "gem-stamps": {
    info: { title: "Gem Stamps", category: "Illustration", year: "2024", order: 5,
      description: "A tiny collectible stamp series: gemstones, thick outlines, riso-ready spot colors." },
    images: [
      ["cover.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#4a3bd9"/>
        <rect x="${w * 0.2}" y="${h * 0.18}" width="${w * 0.6}" height="${h * 0.5}" fill="#fbe8d8" rx="16"
          stroke="#141414" stroke-width="10" stroke-dasharray="4 26" stroke-linecap="round"/>
        <path d="M${w * 0.5} ${h * 0.27} l 130 100 l -130 210 l -130 -210 z" fill="#e9427a" stroke="#141414" stroke-width="12"/>
        ${T(w * 0.22, h * 0.85, 120, "#fbe8d8", "GEM 01")}
      `)],
      ["02.png", 1600, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#fbe8d8"/>
        <path d="M${w * 0.3} ${h * 0.3} l 110 80 l -110 190 l -110 -190 z" fill="#3ba7a0" stroke="#141414" stroke-width="12"/>
        <path d="M${w * 0.7} ${h * 0.32} l 110 80 l -110 190 l -110 -190 z" fill="#f0b23e" stroke="#141414" stroke-width="12"/>
      `)],
    ],
  },
  "leaked-scents": {
    info: { title: "Leaked", category: "Branding", year: "2025", order: 6,
      description: "Packaging and identity for a home fragrance concept: quiet bottles, loud ghosts, a spooky-season limited run." },
    images: [
      ["cover.png", 1200, 1500, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#dcdcd4"/>
        <rect x="${w * 0.38}" y="${h * 0.3}" width="${w * 0.24}" height="${h * 0.44}" rx="26" fill="#f7f5ee" stroke="#141414" stroke-width="6"/>
        <rect x="${w * 0.44}" y="${h * 0.22}" width="${w * 0.12}" height="${h * 0.1}" rx="12" fill="#b9b9ad"/>
        ${T(w * 0.415, h * 0.56, 64, "#141414", "LEAKED", 'letter-spacing="6"')}
        <ellipse cx="${w * 0.2}" cy="${h * 0.72}" rx="90" ry="120" fill="#fdfdfb"/>
        <circle cx="${w * 0.18}" cy="${h * 0.68}" r="12" fill="#141414"/>
        <circle cx="${w * 0.23}" cy="${h * 0.68}" r="12" fill="#141414"/>
        ${T(70, 170, 110, "#141414", "spooky season")}
      `)],
      ["02.png", 1600, 1200, (w, h) => svg(w, h, `
        <rect width="${w}" height="${h}" fill="#141414"/>
        <ellipse cx="${w * 0.5}" cy="${h * 0.5}" rx="150" ry="200" fill="#fdfdfb"/>
        <circle cx="${w * 0.46}" cy="${h * 0.44}" r="16" fill="#141414"/>
        <circle cx="${w * 0.54}" cy="${h * 0.44}" r="16" fill="#141414"/>
        ${T(w * 0.12, h * 0.9, 90, "#dcdcd4", "boo.")}
      `)],
    ],
  },
};

const root = path.join(process.cwd(), "public", "work");

for (const [slug, project] of Object.entries(projects)) {
  const dir = path.join(root, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "info.json"), JSON.stringify(project.info, null, 2));
  for (const [name, w, h, make] of project.images) {
    await sharp(Buffer.from(make(w, h))).png({ quality: 90 }).toFile(path.join(dir, name));
  }
  console.log(`✓ ${slug} (${project.images.length} images)`);
}
