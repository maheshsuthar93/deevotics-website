import { pages, preview, site } from "../data";
export default function sitemap() {
  return pages
    .filter(([slug]) => slug !== preview)
    .map(([s]) => ({ url: site.url + "/" + (s ? s + "/" : "") }));
}
export const dynamic = "force-static";
