# honeyberries.net

[![Build](https://img.shields.io/github/actions/workflow/status/HoneyBerries/honeyberries.net/build.yml?style=flat-square&label=build)](https://github.com/HoneyBerries/honeyberries.net/actions/workflows/build.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![License](https://img.shields.io/github/license/HoneyBerries/honeyberries.net?style=flat-square)](LICENSE)

Source for my personal site, [honeyberries.net](https://honeyberries.net): a small portfolio with an about page, a project list, a live Minecraft mods and plugins page, a page for my Discord bot [Modcord](https://honeyberries.net/projects/modcord) (with its privacy policy and terms), and a way to get in touch.

## Stack

- **Next.js 16** (App Router, [Cache Components](https://nextjs.org/docs/app/getting-started/caching) enabled) + React 19 + TypeScript
- **Tailwind CSS v4** for styling, shadcn-style primitives in `components/ui` (built on `@base-ui/react`)
- **next-themes** for light/dark mode, **lucide-react** for icons
- **Vercel** for hosting, with Vercel Analytics and Speed Insights

## Getting started

Requires Node.js 24 (what CI uses) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with Turbopack |
| `npm run build` | Standard Next.js server build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

There is no test suite; `npm run lint` and `npm run build` are the checks.

## Pages

| Route | What it is |
|---|---|
| `/` | Home: hero and the Cal Webring widget |
| `/about` | About me, skills and stats |
| `/projects` | Project cards |
| `/projects/minecraft` | My Modrinth mods, plugins and datapacks, fetched live from the Modrinth API and cached for a few minutes |
| `/projects/modcord` | Modcord landing page, with `/projects/modcord/privacy` and `/projects/modcord/terms` |
| `/contact` | Social links |
| `/discord`, `/modcord/invite` | Temporary (307) redirects to the Discord server invite and the Modcord bot invite; the URLs live in `lib/data/site.ts` |

## Structure

- `app/` — routes, metadata, `robots.ts` and `sitemap.ts` (add new routes to the sitemap by hand)
- `components/site/` — shared site pieces: navbar, footer, hero, about, projects, contact, Minecraft page, the `GlowCard` and `Section` building blocks, the webring widget
- `components/modcord/`, `components/legal/` — the Modcord page and the shared legal-page layout
- `components/ui/` — shadcn-generated primitives (`button`, `card`, `badge`)
- `components/icons/` — brand icons (Discord, GitHub, Modrinth)
- `lib/data/` — content as data (projects, skills, site constants, Modcord content) instead of hardcoded JSX
- `lib/modrinth.ts` — the cached Modrinth fetch and its grouping and formatting helpers
- `lib/metadata.ts` — `pageMetadata()`, which every page uses so share images and canonical URLs stay consistent
- `docs/superpowers/` — design specs and the implementation plan for the Modcord and Minecraft pages (historical; see the status note in each)
- `examples/Design System.html` — a standalone reference of the design tokens in `app/globals.css`

## Deployment

Vercel deploys from git: pushing to `main` deploys to production. GitHub Actions (`.github/workflows/build.yml`) only runs lint and build on every push and pull request; it does not deploy.

Dependencies are updated by a monthly automated pull request (`deps/YYYY-MM-DD`). Keep `next` at 16.4.6 or newer, and keep `next` with `eslint-config-next`, and `react` with `react-dom`, on matching versions.

## License

GPL-3.0 — see [LICENSE](LICENSE).
