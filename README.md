# Deevotics Technologies

Use Node 22.12 or later and run `npm ci` in this directory. Run `npm run dev` and open http://localhost:3000.

Run `npm run lint`, `npm run build` and `npm run check`. The production build uses Next.js Webpack and emits static directories in `out/`. Run `node verify.mjs` with Google Chrome installed for local Playwright checks and axe reports. To preview manually, run `python3 -m http.server 8080 --directory out`.

## Inquiries and deployment

The static preview and Next dev server have no mail endpoint. Use Node 22.12+ and Wrangler 4. Run `node --test worker.test.mjs` for isolated delivery tests and `npx wrangler dev` after building for a local Worker. With no secrets the Worker returns 503 for valid submissions. The website retains entered values for retry on the current page. It has no persistent lead queue.

1. Obtain approval for Resend and the sender domain. Verify a sending domain with the owner using [Resend domain setup](https://resend.com/docs/dashboard/domains/introduction). Coordinate any DNS edits separately. Confirm hello@deevotics.com receives mail.
2. Create a sending-only API key scoped to the verified domain. Provide RESEND_API_KEY and INQUIRY_FROM (a verified sender mailbox) as Worker secrets. Use ignored .dev.vars for local testing. Never prefix either with NEXT_PUBLIC_. Local testing with credentials sends real mail. For production use the existing Worker settings or, only after release approval, `npx wrangler secret put RESEND_API_KEY` and `npx wrangler secret put INQUIRY_FROM`. Secret updates can publish versions.
3. Confirm the INQUIRIES rate limit namespace 1001 is available. The Worker checks same-origin JSON, a honeypot, a 16 KiB body cap and five requests per IP per minute per Cloudflare location. Monitor spam and consider Turnstile if necessary. Keep request bodies and personal data out of logs. Unchanged retries use the same [Resend idempotency key](https://resend.com/docs/dashboard/emails/idempotency-keys).
4. Run the checks above, then `npx wrangler deploy --dry-run`. Verify the account, Worker name, assets binding and rate limit. After owner approval run `npx wrangler deploy` from this directory. Keep the existing routes and DNS. Test demo, phone-only and service inquiries through to the inbox, check Reply-To, and monitor bounces. API acceptance does not guarantee inbox delivery.

## Publication review

- In src/data.ts keep founderBio empty pending approval of the founder's 12+ years wording. Only add verified HTTPS profile links and a confirmed WhatsApp Business https://wa.me/ URL with international digits. Supply approved HTTPS brochure and video links in resources. Confirm Work readiness, production QC and Excel import availability before expanding claims.
- Supply approved One screenshots of the dashboard, quotation editor and PDF preview, projects and orders, items and parts, cutting layout, sheet inventory, offcuts, production tracking, piece labels, packaging and shipment. Use demo records and remove confidential data including PDF details, IDs and barcodes. Request desktop 1600×1000, tablet 1200×900 and mobile 780×1688 where supported. Export WebP or AVIF with intrinsic dimensions, descriptive alt text and lazy loading below the fold. Prioritize the dashboard for home and cutting layout for One.
- Review privacy and website terms before release. Confirm Cloudflare Web Analytics injection in the dashboard and on the live site, provider retention, mailbox deletion procedures, legal contact, consent requirements and vendor agreements. No Insights script is injected by this repository. No GA4 or external conversion collector is enabled.
- In Google Search Console select a verified property or arrange ownership verification with the owner. Submit https://deevotics.com/sitemap.xml, inspect all eight URLs, check robots.txt and confirm that demo URLs canonicalize to /contact/. Check social previews, indexing and field Core Web Vitals after release.

## Google Analytics 4

The tracked public file `.env.production` supplies `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-0RPPC4ER6X` for local production builds and CI. Run `npm ci` and `npm run build` before deploying the resulting Worker assets. Override the variable in the build environment with an empty string to disable GA. Worker runtime variables cannot change exported JavaScript. Keep secrets out of this file. Development builds disable GA.

Before release, the property owner should review the privacy page, provider retention settings and Cloudflare Web Analytics status. Confirm that no Cloudflare integration or tag manager injects a second Google tag. In the GA4 web stream turn off Enhanced Measurement, especially browser history page changes, forms, outbound links, site search and file downloads. Automatic events can duplicate manual counts and include raw URLs. Keep automatic user-provided data collection, Google Signals and advertising features off. Mark `generate_lead` as a key event once per event. Check DebugView with consent granted using synthetic data. Confirm no Google requests with consent declined.

The footer offers opt-in and withdrawal. The site counts one view per canonical path change and excludes query strings, fragments and referrers. Brochure downloads measure link activation only. The WhatsApp and brochure links remain hidden until configured. The old optional window event dispatcher has been replaced. Run `node verify.mjs` against the default production build for mocked Google tag and inquiry checks.
