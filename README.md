# Deevotics Technologies

Use Node 22.12 or later and run `npm ci` in this directory. Run `npm run dev` and open http://localhost:3000.

Run `npm run lint`, `npm run build` and `npm run check`. The production build uses Next.js Webpack and emits static directories in `out/`. Run `node verify.mjs` with Google Chrome installed for local Playwright checks and axe reports. To preview manually, run `python3 -m http.server 8080 --directory out`.

## Cloudflare Pages

Create a separate Pages project for the corporate site. Set the repository root to website if deploying from the parent directory. Use no framework preset, Node 22.12 or newer, build command `npm run build` and output directory `out`. No server adapter or SPA redirect is needed. Check direct loads and refreshes on /products/one/ and /contact/ on the preview domain. Attach deevotics.com only after approval. Preserve existing product DNS records and deployments.

## Publishing checklist

Edit src/data.ts for navigation, company, products and services. A nonempty status suppresses application links and labels features as planned. Clear it only after confirming the feature list and URL. Add approved screenshots at the comment in src/app/[...path]/page.tsx with dimensions and meaningful alt text. Brand kit v2 files live under public/brand.

Verify mailbox delivery for hello@deevotics.com, review privacy and terms against actual practices, and confirm product icon clearance. The form opens a mailto draft and requires a configured email client. It stores nothing on the site. Rebuild for content changes and each January to refresh the copyright year.

## Cloudflare Workers static deployment

The corporate Worker `deevotics-website` uses `wrangler.jsonc` from the website repository root. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. Wrangler serves the exported `out/` files directly. Do not add an OpenNext build step. To validate locally without publishing, run `npx wrangler deploy --dry-run` after building.
