# Maya Shoukry, Portfolio

An immersive portfolio for graphic designer Maya Shoukry. Built with Next.js, deployed on Vercel.

## Adding new work (the important part!)

Every folder inside `public/work/` automatically becomes a project. To add a project:

1. Create a folder: `public/work/my-new-project/`
2. Drop your images in it (`.jpg`, `.png`, `.webp`, `.gif`, `.avif`)
   - Name one image `cover.jpg` (or `cover.png`, etc.) and it becomes the grid cover.
   - Other images appear on the project page, sorted by filename (`01.jpg`, `02.jpg`, ...).
3. Optionally add an `info.json` next to the images:

```json
{
  "title": "My New Project",
  "category": "Branding",
  "year": "2026",
  "description": "One or two sentences about the project.",
  "order": 1
}
```

Everything in `info.json` is optional. Without it, the folder name becomes the title
(`my-new-project` → "My New Project"). `order` controls position in the grid (lowest first).

4. Commit and push. Vercel redeploys automatically and the new project appears.

To remove a project, delete its folder. To change a cover, rename which image is `cover.*`.

### No-code way (for Maya, no terminal needed)

1. Open the repo on **github.com** in a browser and go to the `public/work/` folder.
2. Click **Add file → Create new file**, type `my-new-project/info.json` as the name
   (typing the `/` creates the folder), paste the JSON above, commit.
3. Open the new folder, click **Add file → Upload files**, drag the images in
   (one named `cover.jpg`), commit.
4. Vercel rebuilds automatically; the project is live in about a minute.

The site already contains her real projects (pulled from her Adobe Portfolio):
Moonbean Branding, Posters, Social Media, Goblin T-Shirts, Gem Stamps.

## Contact form

The "Get in touch" form submits through Formspree
(`https://formspree.io/f/xdaqgwlv`, configured in `components/ContactForm.tsx`)
and lands in Maya's inbox. Manage submissions and notifications at
[formspree.io](https://formspree.io). If `FORM_ENDPOINT` is ever cleared, the
form falls back to opening the visitor's mail app pre-filled.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (also what Vercel runs)
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. In [vercel.com](https://vercel.com), "Add New Project", import the repo, keep all defaults, deploy.
3. Every future `git push` deploys automatically.

## Structure

- `lib/projects.ts` - reads `public/work/` at build time (the drop-in content system)
- `app/page.tsx` - home: hero, marquee, work grid, about
- `app/work/[slug]/page.tsx` - project pages
- `components/` - nav, footer, cards, reveal-on-scroll, daisy mark
- `scripts/make-placeholders.mjs` - regenerates placeholder images (delete once real work is in)
