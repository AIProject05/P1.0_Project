# Project Handoff — Châu Minh Lộc AI Engineer Portfolio

This document gives a new coding agent a complete, accurate map of the repository: architecture, every module/function, data schema, asset handling, build/deploy pipeline, and testing.

## 1. Overview & Live Deployment

- **Stack:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`
- **Repository:** `git@github.com:AIProject05/P1.0_Project.git` (active branch: `master`; `origin/HEAD -> origin/main`)
- **Hosting:** **GitHub Pages only** (Vercel config `vercel.json` was removed)
- **Live URL:** `https://aiproject05.github.io/P1.0_Project/`
- **CI/CD:** `.github/workflows/deploy.yml` (runs on push to `main`/`master` and `workflow_dispatch`)
  - Uses `actions/configure-pages@v5` with `enablement: true`
  - Passes `VITE_BASE_PATH: ${{ steps.pages.outputs.base_path }}` to `npm run build`
  - Uploads `dist/` via `actions/upload-pages-artifact@v3` and deploys with `actions/deploy-pages@v4`

> **Important:** Because the site is served under the subpath `/P1.0_Project/`, **never** hardcode root-relative URLs like `/avatar.jpg` or `/file.pdf` directly in `<img src>`, `<video src>`, `href`, or download helpers. Always use `resolvePublicAsset()` (in code) or `%BASE_URL%` (in `index.html`).

---

## 2. Directory Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline
├── public/                        # Static assets copied verbatim to dist/
│   ├── avatar.jpg                 # Hero/footer headshot (48 KB)
│   ├── favicon.svg                # Site icon
│   ├── Chau_Minh_Loc_AI_Engineer_CV.pdf  # Downloadable CV PDF (~1.89 MB)
│   └── projects/README.md         # Notes for optional project demos/screenshots
├── src/
│   ├── main.tsx                   # React root mount
│   ├── index.css                  # Tailwind v4 + CSS theme variables (dark/light)
│   ├── vite-env.d.ts              # Declares __PUBLIC_FILES__ build-time global
│   ├── App.tsx                    # Top-level state, hash routing, layout, modals
│   ├── types/portfolio.ts         # All TypeScript interfaces & union types
│   ├── data/portfolio.ts          # Single source of truth for profile & 17 projects
│   ├── utils/assets.ts            # Public asset existence, base-path resolution, download, theme
│   └── components/                # UI components (listed in §4)
├── test-cases/
│   ├── verify-gh-pages.mjs        # Automated test suite (TC-01 .. TC-08)
│   └── README.md                  # Test case matrix & manual smoke checklist
├── index.html                     # Meta tags, Google Fonts, initial theme script, %BASE_URL% assets
├── vite.config.ts                 # Dynamic base path + __PUBLIC_FILES__ scanner
├── tsconfig.json                  # Strict TypeScript config
├── package.json                   # Scripts & dependencies
└── README.md                      # User-facing documentation
```

---

## 3. Build-Time & Runtime Mechanisms

### 3.1 Dynamic Base Path (`vite.config.ts`)
```ts
const rawBase = process.env.VITE_BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
```
- Local `npm run dev` / `npm run build` defaults to `/`.
- GitHub Actions sets `VITE_BASE_PATH=/P1.0_Project` (from `steps.pages.outputs.base_path`), producing `/P1.0_Project/` in `dist/index.html` and `import.meta.env.BASE_URL`.

### 3.2 Public File Discovery (`__PUBLIC_FILES__`)
- `listPublicFiles(publicDir)` in `vite.config.ts` scans `public/` at **build time** (skipping dotfiles) and injects a string array into `__PUBLIC_FILES__`.
- **Consequence:** Adding or removing a file in `public/` requires restarting dev server / rebuilding for `hasPublicAsset()` to reflect the change.
- **Purpose:** Prevents broken 404 console requests when optional PDFs or project demo videos are absent.

### 3.3 Asset Helpers (`src/utils/assets.ts`)
| Function | Behavior |
| --- | --- |
| `hasPublicAsset(urlPath)` | Returns `true` for `http(s)://` URLs or if normalized `/path` exists in `__PUBLIC_FILES__`. |
| `resolvePublicAsset(urlPath)` | Leaves absolute URLs (`http(s)://`, `//`, `data:`) untouched; otherwise prefixes with `import.meta.env.BASE_URL`. |
| `triggerFileDownload(urlPath, filename)` | Creates a temporary `<a href={resolvePublicAsset(urlPath)} download={filename}>`, clicks it, and removes it. |
| `getInitialTheme()` | Returns `'light'` if `<html>` has `.light`, else `'dark'`. |
| `applyTheme(theme)` | Toggles `.dark` / `.light` on `<html>`, updates `<meta name="theme-color">`, persists `localStorage['cml-theme']`. |

### 3.4 Hash Routing & Drawer State (`src/App.tsx`)
- Project case studies open via URL hash `#project-01` .. `#project-17` (parsed by `parseProjectIdFromHash`).
- Hash navigation requires **no server-side SPA rewrite rules** on GitHub Pages.
- Focus is restored to the triggering element when closing the drawer (`lastTriggerRef`).

### 3.5 Theme Bootstrapping (`index.html`)
- Inline `<script>` reads `localStorage.getItem('cml-theme')` before first paint to avoid flash of wrong theme.

---

## 4. Application Functions & Components

### Root Controller — `src/App.tsx`
- State: `activeTab` (`'featured'`), `activeTopics` (`[]`), `searchQuery` (`''`), `activeProjectId` (synced with `window.location.hash`), `cvModalOpen` (`false`).
- Handlers:
  - `openProject(projectId, trigger?)` — saves trigger ref, sets active project, pushes `#project-XX`.
  - `selectProjectInDrawer(projectId)` — switches project inside open drawer using `history.replaceState`.
  - `closeProject()` — clears active project, strips `#project-XX` hash, restores keyboard focus.
  - `handleToggleTopic(topic)` — toggles topic chip filter.
  - `handleResetFilters()` — clears topics and search query.
  - `handleExploreTab(tab)` — switches tab, resets filters, smooth-scrolls to `#projects`.
  - `handleNavigateHighlights()` — resets to `'featured'`, smooth-scrolls to `#highlights`.
  - `handleNavigateAllProjects()` — switches to `'all'`, smooth-scrolls to `#projects`.
  - `handleDownloadCv()` — downloads `profile.shortCvUrl` if present via `hasPublicAsset()`, otherwise opens `CvNoticeModal`.

### Components — `src/components/`
| Component | Responsibility |
| --- | --- |
| `Header.tsx` | Sticky nav bar, section links, highlights/all-projects shortcuts, CV download trigger, `ThemeToggle`. |
| `Hero.tsx` | Profile headline, credibility strip, `Avatar`, primary CTA buttons, optional expanded CV button (only shown when `profile.expandedCvUrl` is set and file exists). |
| `ProjectsSection.tsx` | Tabs (`featured`, `all`, `mitek`, `fpt`, `applied`), topic tag filters, search input, reset button, `EnterpriseSummaryCards`, `MitekPipelineMap`, grid of `ProjectCard`. |
| `ProjectCard.tsx` | Summary card with `MediaPreview`, group/ownership badges, validation badge, topics, opens `CaseStudyDrawer`. |
| `CaseStudyDrawer.tsx` | Accessible slide-over dialog with full objective, contributions, tradeoffs, results, 3-step workflow, tech stack, links, prev/next project navigation, `MediaPreview` gallery mode. |
| `EnterpriseSummaryCards.tsx` | High-level summary cards for enterprise project groups. |
| `MitekPipelineMap.tsx` | Interactive pipeline overview for MiTek Parts A–G (`projects 01–07`). |
| `ExperienceSection.tsx` | Career timeline linking directly to project case studies and filtered tabs. |
| `SkillsSection.tsx` | Grouped technical skills grid. |
| `EducationSection.tsx` | Education history and certifications (EN/JP language badges, etc.). |
| `ContactFooter.tsx` | Contact links, CV download trigger, email/GitHub/Hugging Face/shop/TikTok/optional LinkedIn. |
| `Avatar.tsx` | Renders `<img src={resolvePublicAsset(src)}>` or falls back to `initials` if missing/errored. |
| `MediaPreview.tsx` | Renders `.mp4` / `.gif` / `.png` / `.webp` demos via `resolvePublicAsset()` with gallery switcher; falls back to `WorkflowPreview` SVG when absent/errored. |
| `WorkflowPreview.tsx` | Inline SVG architecture/workflow preview fallback for projects without uploaded media. |
| `CvNoticeModal.tsx` | Fallback dialog shown only when the short CV PDF is missing from `public/` (offers email request or `window.print()`). |
| `InlineText.tsx` | Lightweight inline formatting helper (e.g., backtick code spans in data text). |
| `ThemeToggle.tsx` | Dark/light toggle button using `getInitialTheme()` and `applyTheme()`. |

### Data & Types
- **`src/types/portfolio.ts`**: Defines `PortfolioData`, `ProfileData`, `ProjectItem`, `ProjectGroupId`, `FilterTabId`, `TopicTag`, `PipelinePart`, `ProjectMediaItem`, `ProjectWorkflowStep`, `ProjectContribution`, `ProjectLinks`, `ExperienceItem`, `SkillGroup`, `EducationItem`, `CertificationItem`.
- **`src/data/portfolio.ts`**: Holds `PORTFOLIO` (17 projects across MiTek Vietnam `01–07`, Flagship Independent `08–11`, Applied AI & Cloud `12`, FPT Digital Retail `13–17`) and helper `getProjectById(id)`.

---

## 5. npm Scripts & Testing

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server on `127.0.0.1` |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run build` | Typecheck + Vite production build into `dist/` |
| `npm run preview` | Preview `dist/` locally on `127.0.0.1` |
| `npm test` | Run `test-cases/verify-gh-pages.mjs` (local checks `TC-01`–`TC-07`) |
| `npm run test:live` | Same + `TC-08` checking live `https://aiproject05.github.io/P1.0_Project/` |

### Test Suite Details (`test-cases/verify-gh-pages.mjs`)
- `TC-01`: Confirms `vercel.json` is deleted.
- `TC-02`: Validates `.github/workflows/deploy.yml` actions and `VITE_BASE_PATH`.
- `TC-03`: Runs `npm run typecheck`.
- `TC-04`: Builds with `VITE_BASE_PATH=/P1.0_Project`.
- `TC-05`: Asserts `dist/index.html` prefixes `favicon.svg`, `og:image`, JS, and CSS with `/P1.0_Project/`.
- `TC-06`: Confirms every referenced asset in `dist/index.html` exists in `dist/`.
- `TC-07`: Serves `dist/` locally under `/P1.0_Project/` and asserts HTTP 200 for HTML, favicon, avatar, JS, and CSS.
- `TC-08` (`--live`): Asserts live GitHub Pages URL returns HTTP 200 with `<div id="root"></div>`.

Environment overrides: `TEST_BASE_PATH` and `LIVE_URL`.

---

## 6. Common Tasks for Future Agents

- **Update content/projects/links:** Edit `src/data/portfolio.ts` only; rebuild and run `npm test`.
- **Replace CV PDF:** Replace `public/Chau_Minh_Loc_AI_Engineer_CV.pdf`, rebuild, commit, and push.
- **Enable expanded CV button:** Add `public/Chau_Minh_Loc_Expanded_CV.pdf` and set `profile.expandedCvUrl = '/Chau_Minh_Loc_Expanded_CV.pdf'`.
- **Add project demo media:** Place files in `public/projects/` and add entries to that project's `media` array in `src/data/portfolio.ts`.
- **Security rule:** Never commit `.env` files, API keys, tokens, or private identifiers anywhere in the repo or `public/`.
- **Branch note:** `origin/HEAD` points to `main` (currently older), while recent commits were pushed to `master`. Check `git status` and `git branch -vv` before pushing.
