# Organic search review for Deevotics One

## Baseline

The original eight marketing routes used static HTML, local fonts, one main heading per page, canonical links, social cards and a sitemap. The existing robots file already allowed crawling and pointed to the sitemap. The Work preview was listed for indexing. Product copy led with quotations, the main page carried all manufacturing detail and there were no breadcrumb trails or educational guides.

## Pages and search intent

| Page | Primary intent | Change |
| --- | --- | --- |
| / | Business software and custom development | Updated One summary and shared demo link |
| /products/one/ | Furniture manufacturing software, furniture factory management software | Project through shipment, links to workflows and guide |
| /products/one/cut-optimization/ | Panel cutting optimization software, sheet cutting optimization software | New layout example with kerf and grain |
| /products/one/production-management/ | Furniture production management software | New piece tracking and dispatch walkthrough |
| /products/one/inventory-management/ | Furniture inventory management software | New warehouse and stock reconciliation walkthrough |
| /products/one/offcut-management/ | Offcut management software | New remnant selection and reuse example |
| /products/one/order-management/ | Modular furniture manufacturing software | New project, cabinet and piece breakdown |
| /resources/reduce-material-waste/ | How to reduce material waste in furniture manufacturing | New material balance exercise |
| /about/ | Deevotics Technologies company information | Description, manufacturing example and breadcrumbs |
| /services/ | Custom software development services | Breadcrumbs |
| /contact/ | Product demo and project inquiries | Description and breadcrumbs |
| /privacy/ and /terms/ | Website policies | Breadcrumbs |
| /products/work/ | Workforce product preview | Breadcrumbs and noindex, excluded from sitemap |

The generated file is [out/sitemap.xml](out/sitemap.xml). Query variants use the canonical contact URL. The separate Flutter shell on one.deevotics.com includes noindex and nofollow, effective after its own release. Keep authentication in place independently of search directives.

## Evidence and publishing limits

- The One API modules for projects, orders, order items, parts and pieces support the job breakdown. The optimization material group implementation checks grain and kerf. Sheet and inventory transaction services cover physical sheets, reusable offcuts and warehouse movements. Piece processes, packaging and shipment transitions support the production walkthrough. The client contains label printing and shop floor views.
- These are source checks. Verify the intended subscription and release with the product owner. Quotation code exists, but release availability was not established. Quality checks are described as manual practice. No dedicated inspection module is claimed. No approved factory screenshots were available in the site assets.
- Use the existing typography, cards and button components. Add new published guide content under guides in src/oneContent.ts and a matching short path and label in src/data.ts. Keep drafts outside the page registry. The shared renderer supplies links, metadata, breadcrumbs and the demo action.
- After a production build, run node verify-seo.mjs for static checks, node verify.mjs for browser checks and node verify-analytics.mjs for intercepted GA requests. The SEO test prints uncompressed HTML and referenced script sizes, including framework and legacy scripts. These sizes do not measure actual network transfer or field performance.

## After an approved release

1. Verify the deevotics.com domain property in Search Console. Submit https://deevotics.com/sitemap.xml and check the 13 listed URLs. Inspect the product page, five feature URLs and guide, then compare Google's selected canonical to the declared URL.
2. Check the live Work preview and app login exclusions after their respective releases. Verify redirects from the old quote paths and non-trailing-slash variants. Test the contact form URL with demo=one.
3. Run Google's Rich Results Test on the product and a feature URL. Check BreadcrumbList and Organization. SoftwareApplication describes the product without an invented price, rating or review. Do not expect a software rich result without the required information.
4. Review Core Web Vitals, page indexing and search queries after Google gathers data. Compare organic landing pages with consented generate_lead key events in GA4. Count confirmed inquiries separately from clicks.
5. Prioritize guides on a modular kitchen shift handover, grain and kerf in panel layouts, organizing a remnant rack, and comparing Excel with production software using one example order. Use approved screenshots with fictional records.
