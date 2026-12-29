<div align="center">

<img src="public/flame.svg" width="64" alt="Fried & Crispy logo">

# Fried & Crispy

**Modern restaurant storefront, menu ordering, live order tracking, and staff POS for Gorakhpur.**

[![Live Storefront](https://img.shields.io/badge/Live_Demo-friedandcrispy.vercel.app-E85D04?style=for-the-badge&logo=vercel&logoColor=white)](https://friedandcrispy.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres-3FCF8E?style=for-the-badge&logo=supabase&logoColor=black)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Storefront](https://friedandcrispy.vercel.app/) · [Browse Menu](https://friedandcrispy.vercel.app/menu) · [Track Order](https://friedandcrispy.vercel.app/track) · [Architecture](#architecture) · [Run Locally](#run-locally)

<br>

<img src="public/hero-bg.jpg" width="820" alt="Fried chicken, burgers and fries">

</div>

---

## Features at a Glance

| Experience | What it includes |
| :--- | :--- |
| **Customer Storefront** | Featured dishes, category filters, instant search, persistent cart, and checkout |
| **Order Tracking** | Live status lookup by order number at `/track` |
| **Menu Management** | Staff uploads and category curation at `/admin/menu` (prioritizes `menu-images/replacements/`) |
| **Operations & POS** | Incoming orders, sales summaries, and point-of-sale staff screens |

## Architecture

```mermaid
flowchart LR
    C["Customer Browser"] --> V["React + Vite SPA (Vercel)"]
    S["Staff Admin / POS"] --> V
    V --> SB["Supabase (Postgres + Storage)"]
    SB --> DB["Orders & Menu Tables"]
    SB --> ST["menu-images Bucket"]
```

## Run Locally

Use **Node.js 22** and **npm**.

```bash
git clone https://github.com/himanshudev28/friedandcrispy.git
cd friedandcrispy
npm install
```

> **Note:** The existing npm lockfile predates several dependencies, so a clean `npm ci` may fail. Use `npm install`.

Create a git-ignored `.env.local` for your own Supabase project:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Only use a publishable key in the browser. For a new database, review and apply the SQL files under `supabase/migrations/` in timestamp order, then run:

```bash
npm run dev   # http://localhost:8080
```

Restart Vite after changing environment variables.

<details>
<summary><b>Where to make changes (source map)</b></summary>

| Area | Location |
| :--- | :--- |
| Homepage and featured dishes | `src/pages/Index.tsx` |
| Menu, search and cart | `src/pages/MenuPage.tsx` and `src/components/menu/` |
| Order lookup | `src/pages/TrackOrder.tsx` |
| Routes and staff screens | `src/App.tsx` and `src/pages/Admin*.tsx` |
| Typography, colors and motion | `src/index.css` and `tailwind.config.ts` |
| Favicon and fonts | `public/flame.svg` and `public/fonts/` |

**Menu photos:** For matched dishes, the storefront displays the illustrative AI photos in `public/menu/` ahead of legacy uploads. To replace a photo, upload it in `/admin/menu` — the app saves new uploads under `menu-images/replacements/` and gives them priority.

</details>

<details>
<summary><b>Test, build & Vercel deployment</b></summary>

- `npm test` — Vitest and React Testing Library tests
- `npm run lint` — ESLint checks
- `npm run build` — production bundle in `dist/`
- `npm run preview` — serve built files locally

On Vercel, configure the two public environment variables above, select the **Vite** preset, and publish `dist/`. The rewrite in `vercel.json` supports direct links to React Router pages.

</details>

> [!WARNING]
> **Admin security:** The current `/admin` login is a demo — the credential check runs in the browser and stores a local flag. Before handling real orders, replace it with server-verified authentication, enforce staff permissions in Supabase policies, and rotate any exposed credentials.

---

<div align="center">

Built by **[Himanshu Singh](https://github.com/himanshudev28)** · Star the repo if you find it useful

</div>
