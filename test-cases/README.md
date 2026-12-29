# Test Cases — GitHub Pages Hosting

Reusable automated and manual test cases for verifying the portfolio builds and runs correctly on **GitHub Pages** (`https://aiproject05.github.io/P1.0_Project/`).

## Quick Run

```bash
# Run local verification (build, asset paths, subpath HTTP server)
npm test

# Also verify the live GitHub Pages deployment
npm run test:live
```

Override defaults if the repo name or custom domain changes:

```bash
TEST_BASE_PATH=/custom-path npm test
LIVE_URL=https://example.com/ npm run test:live
```

## Automated Test Cases (`test-cases/verify-gh-pages.mjs`)

| ID | Description | Expected Result |
| --- | --- | --- |
| `TC-01` | Vercel config removed | `vercel.json` does not exist in repo root |
| `TC-02` | GitHub Pages workflow exists and is valid | `.github/workflows/deploy.yml` uses `configure-pages`, `upload-pages-artifact`, `deploy-pages`, and passes `VITE_BASE_PATH` |
| `TC-03` | TypeScript typecheck passes | `npm run typecheck` exits with code 0 |
| `TC-04` | Production build with subpath | `VITE_BASE_PATH=/P1.0_Project npm run build` creates `dist/index.html` |
| `TC-05` | Asset paths use base prefix | `favicon.svg`, `og:image`, JS bundle, and CSS bundle start with `/P1.0_Project/` |
| `TC-06` | Built assets exist | Every asset referenced in `dist/index.html` exists on disk under `dist/` |
| `TC-07` | Local subpath server check | Serving `dist/` under `/P1.0_Project/` returns HTTP 200 for HTML, favicon, avatar, JS, and CSS |
| `TC-08` | Live URL check (`--live` only) | `https://aiproject05.github.io/P1.0_Project/` returns HTTP 200 with root mount element |

## Manual Smoke Test Checklist (After Deploy)

- [ ] Open `https://aiproject05.github.io/P1.0_Project/` — no 404 errors in browser DevTools Console/Network.
- [ ] Profile avatar image loads cleanly in the hero section.
- [ ] Light/dark theme toggle switches colors and persists across reload.
- [ ] Clicking a project card opens the drawer and updates URL hash (`#project-01`, etc.); refreshing loads that drawer directly.
- [ ] Browser tab favicon renders properly.
- [ ] GitHub Actions tab shows a green **Deploy to GitHub Pages** workflow run.
- [ ] Vercel project is disconnected/deleted so no duplicate deployments occur.
