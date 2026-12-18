import { pages, site } from "../data";
export default function sitemap() {
  return pages.map(([s]) => ({ url: site.url + "/" + (s ? s + "/" : "") }));
}
export const dynamic="force-static"
