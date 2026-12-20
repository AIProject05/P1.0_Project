# Châu Minh Lộc — AI Engineer Portfolio

Modern React + TypeScript + Vite + Tailwind CSS portfolio showcasing all **17 documented AI engineering projects** across **MiTek Vietnam** (`01–07`), **Flagship Independent Builds** (`08–11`), **Applied AI & Cloud** (`12`), and **FPT Digital Retail** (`13–17`).

## Local Development

```bash
npm install
npm run dev
```

Build and typecheck before deploying:

```bash
npm run typecheck
npm run build
npm run preview
```

## Updating Content & Personal Assets

All profile details, ownership tags, links, experience, education, skills, and project case studies live in a single typed file:

- **`src/data/portfolio.ts`**

### Asset Checklist (`public/`)

| Asset | Path | Behavior when absent |
| --- | --- | --- |
| Profile headshot | `public/avatar.jpg` | Falls back cleanly to `CL` initials |
| Short CV PDF (HR) | `public/Chau_Minh_Loc_AI_Engineer_CV.pdf` | Shows a clean dialog offering email request or print fallback |
| Expanded Appendix PDF (19 pp, optional) | `public/Chau_Minh_Loc_Expanded_CV.pdf` | Button stays hidden until file is added **and** `profile.expandedCvUrl` is set |
| Demo media (`.mp4` / `.gif` / `.png` / `.webp`) | `public/projects/<name>.mp4` | Falls back to a bespoke inline SVG architecture/workflow preview |

> **Tip:** Vite scans `public/` at build time (`__PUBLIC_FILES__` in `vite.config.ts`) so missing optional PDFs or demo videos never cause broken 404 console requests. Rebuild after adding new files to `public/`.

### Adding Project Demo Videos / Screenshots

1. Place a looping muted 15–25s `.mp4`, `.gif`, or `.png`/`.webp` file inside `public/projects/` (for example, `public/projects/r1-demo.mp4`).
2. Add an entry to that project's `media` array in `src/data/portfolio.ts`:

```ts
media: [
  {
    type: 'video', // or 'image'
    src: '/projects/r1-demo.mp4',
    alt: 'Hybrid RAG assistant answering a Yu-Gi-Oh! rule question',
    caption: 'Telegram live run showing cited ruling sources',
  },
],
```

### Optional Profile Fields in `src/data/portfolio.ts`

- **`profile.availability`**: Set to `'Available immediately'` or `'Available with 2 weeks notice'` to append it to the hero hiring pitch. Leave empty `''` to omit.
- **`profile.linkedinUrl`**: Set to your LinkedIn URL (e.g. `'https://www.linkedin.com/in/...'`) to show the LinkedIn icon in the hero and footer. Leave empty `''` to hide.
- **`profile.expandedCvUrl`**: Set to `'/Chau_Minh_Loc_Expanded_CV.pdf'` once you add that file to `public/`.
- **`project.ownership`**: Edit per project (e.g. `'Solo Builder'`, `'Core Contributor'`, `'AI Backend Contributor'`).

## Security & Privacy

Never commit `.env` files, API keys, Telegram bot tokens, Supabase secret keys, OAuth refresh tokens, or private Google Drive folder IDs anywhere in this repository or `public/`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel (framework preset: **Vite**, build command: `npm run build`, output directory: `dist`).
3. `vercel.json` configures long-lived immutable caching for `/assets/*` and baseline security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).
