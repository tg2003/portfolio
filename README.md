# Tharinda Gimhana — Personal Portfolio Website

A static, editorial personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. No backend server or database is required.

All content is managed through local TypeScript files inside `src/data/`.

---

## Project Structure

- `public/images/tharinda-portrait.png` — Transparent hero portrait cutout (generated locally from the original photo without modifying the source image).
- `src/data/projects.ts` — Software Developer featured projects (placeholder slots ready to fill in).
- `src/data/videos.ts` — All 19 unique YouTube videos (canonical URLs, original `sourceUrl`, categories, and `standard` / `short` formats).
- `src/data/socialLinks.ts` — Verified profile URLs (GitHub, LinkedIn, YouTube) plus commented slots for Email, Facebook, TikTok, and an optional external contact form endpoint.
- `src/data/skills.ts` — Categorized skills across all 9 required areas.
- `src/data/education.ts` — Education and experience vertical timeline entries.
- `src/data/achievements.ts` — Optional achievements list (empty until verified items are added).

---

## Common Updates

### 1. Update Software Projects
Open `src/data/projects.ts` and replace each placeholder object with:
- `title`: Project name
- `description`: Short summary
- `tags`: Array of technologies used
- `githubUrl`: Individual repository URL (or `null`)
- `liveUrl`: Deployed live link (or `null`)
- `imageSrc`: Screenshot path under `public/images/` (e.g. `"/images/project-1.png"`)
- `isPlaceholder`: Set to `false`

### 2. Add or Remove YouTube Videos
Open `src/data/videos.ts`:
- Extract the 11-character YouTube video ID.
- Set `format` to `"standard"` (16:9) or `"short"` (9:16).
- Set `canonicalUrl` without `?si=` tracking parameters.
- Add the real video title in the optional `title` field to replace the neutral numbered label.

### 3. Change Video Categories
In `src/data/videos.ts`, change a video's `category` between:
- `"content-creator-tutor"`
- `"video-editor"`

### 4. Update Skills
Open `src/data/skills.ts` and add confirmed languages, frameworks, databases, and editing tools inside each category's `items` array.

### 5. Update Social & Profile Links
Open `src/data/socialLinks.ts`:
- Uncomment and complete `email`, `facebook`, or `tiktok` entries when ready.
- Optionally enable a real external form provider (Formspree or Web3Forms) by updating `contactFormConfig`.

### 6. Replace Your Portrait
Place a new transparent PNG/WebP cutout at `public/images/tharinda-portrait.png` (or update the `<img src="/images/..." />` path in `src/components/Hero.tsx`).

---

## Local Development & Deployment

```bash
npm install
npm run dev      # Local development server
npm run build    # Static export build into /out
```

### Deploy via GitHub & Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js and deploys the static site on every push to your main branch.
