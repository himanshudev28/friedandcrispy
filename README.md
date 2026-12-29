# Fried & Crispy

[Open the storefront](https://friedandcrispy.vercel.app/) · [Browse the menu](https://friedandcrispy.vercel.app/menu) · [Track an order](https://friedandcrispy.vercel.app/track)

Fried & Crispy is a restaurant storefront for Gorakhpur. Customers can filter the menu, add items to a cart, place an order and check its status with an order number. Staff pages cover menu management, incoming orders, sales and point of sale.

![Fried chicken, burgers and fries](public/hero-bg.jpg)

## Run locally

Use Node.js 22 and npm. From the project root, run `npm install`. The existing npm lockfile predates several dependencies, so a clean `npm ci` may fail.

Create a git-ignored `.env.local` for your own Supabase project.

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Only use a publishable key in the browser. For a new database, review and apply the SQL files under `supabase/migrations` in timestamp order. Add categories and menu items to populate the storefront.

Run `npm run dev` and open [localhost:8080](http://localhost:8080). Restart Vite after changing environment variables.

## Where to make changes

| Area | Location |
| --- | --- |
| Homepage and featured dishes | `src/pages/Index.tsx` |
| Menu, search and cart | `src/pages/MenuPage.tsx` and `src/components/menu/` |
| Order lookup | `src/pages/TrackOrder.tsx` |
| Routes and staff screens | `src/App.tsx` and `src/pages/Admin*.tsx` |
| Typography, colors and motion | `src/index.css` and `tailwind.config.ts` |
| Favicon and fonts | `public/flame.svg` and `public/fonts/` |

### Menu photos

Upload an item photo in `/admin/menu`. If the image URL is empty or the upload fails to load, `DishImage.tsx` matches the name and category to a representative AI-generated photo in `public/menu/` or a cutout in `public/dishes/`. These images are illustrative. Replace them with restaurant photos for accurate portions and ingredients.

### Admin security

The current `/admin` login is a demo. The browser contains the credential check and stores a local flag. Anyone can inspect the client bundle. Before handling real orders, replace this with server-verified authentication, enforce staff permissions in Supabase policies and rotate any exposed credentials.

## Test and deploy

- `npm test` runs Vitest and React Testing Library tests.
- `npm run lint` checks the source with ESLint.
- `npm run build` creates the production bundle in `dist/`.
- `npm run preview` serves the built files locally.

On Vercel, configure the two public environment variables above, use the Vite preset and publish `dist/`. The rewrite in `vercel.json` supports direct links to React Router pages. Verify the menu, cart and order lookup against a test database before accepting orders.
