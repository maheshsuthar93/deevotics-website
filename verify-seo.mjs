import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { chromium } from "playwright";
const origin = "https://deevotics.com";
const read = (file) => readFileSync("out/" + file, "utf8");
const urls = Array.from(
  read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g),
  (m) => m[1],
);
const pages = readdirSync("out", { recursive: true })
  .filter(
    (file) =>
      /(^|\/)index.html$/.test(file) && !/^(404|_not-found)\//.test(file),
  )
  .map((file) => origin + "/" + file.slice(0, -10));
const preview = origin + "/products/work/";
assert.deepEqual(urls.sort(), pages.filter((url) => url !== preview).sort());
assert(read("robots.txt").includes(origin + "/sitemap.xml"));
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  });
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    return route.fulfill({
      path:
        "out" +
        decodeURIComponent(url.pathname) +
        (url.pathname.endsWith("/") ? "index.html" : ""),
    });
  });
  const titles = new Set(),
    descriptions = new Set(),
    linked = new Set();
  for (const url of pages) {
    await page.goto(url);
    const data = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector("meta[name=description]")?.content,
      canonical: document.querySelector("link[rel=canonical]")?.href,
      robots: document.querySelector("meta[name=robots]")?.content,
      og: Object.fromEntries(
        [...document.querySelectorAll('meta[property^="og:"]')].map((el) => [
          el.getAttribute("property"),
          el.content,
        ]),
      ),
      headings: [...document.querySelectorAll("main h1")].map(
        (h) => h.textContent,
      ),
      schemas: [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ].map((el) => JSON.parse(el.textContent)),
      links: [...document.links].map((a) => a.href),
      images: [...document.images].map((i) => [
        i.src,
        i.getAttribute("alt"),
        i.closest("header a")?.textContent.trim(),
      ]),
      scripts: [...document.scripts].filter((s) => s.src).map((s) => s.src),
      width: document.documentElement.scrollWidth,
      demo: document.querySelector("main a[data-event=request_demo_click]")
        ?.href,
    }));
    assert.equal(data.width, 360, url);
    assert.equal(data.headings.length, 1, url);
    assert(data.headings[0].trim() && data.title && data.description, url);
    assert(!titles.has(data.title) && !descriptions.has(data.description), url);
    titles.add(data.title);
    descriptions.add(data.description);
    assert.equal(data.canonical, url);
    assert.equal(data.robots?.includes("noindex") ?? false, url === preview);
    assert.equal(data.og["og:url"], url);
    assert.equal(data.og["og:title"], data.title);
    assert.equal(data.og["og:description"], data.description);
    assert(existsSync("out" + new URL(data.og["og:image"]).pathname));
    for (const [src, alt, linkLabel] of data.images) {
      assert(alt?.trim() || (alt === "" && linkLabel), src);
      assert(existsSync("out" + new URL(src).pathname), src);
    }
    for (const link of data.links) {
      const target = new URL(link);
      if (target.origin !== origin) continue;
      assert(pages.includes(origin + target.pathname), link);
      if (target.hash)
        assert(
          read(target.pathname.slice(1) + "index.html").includes(
            'id="' + target.hash.slice(1) + '"',
          ),
          link,
        );
      linked.add(origin + target.pathname);
    }
    for (const schema of data.schemas)
      assert.equal(schema["@context"], "https://schema.org");
    const byType = (type) => data.schemas.find((s) => s["@type"] === type);
    const org = byType("Organization");
    assert.equal(org.url, origin);
    assert(org.name && org.logo);
    if (url !== origin + "/") {
      const trail = byType("BreadcrumbList").itemListElement;
      assert.equal(trail.at(-1).item, url);
      trail.forEach((item, i) =>
        assert(
          item.position === i + 1 && item.name && pages.includes(item.item),
        ),
      );
    }
    if (url === origin + "/products/one/") {
      const app = byType("SoftwareApplication");
      assert.equal(app.publisher["@id"], org["@id"]);
      assert(
        app.name &&
          app.applicationCategory &&
          app.featureList.length &&
          app.url === url,
      );
    }
    if (
      url.startsWith(origin + "/products/one/") ||
      url.includes("/resources/")
    )
      assert.equal(data.demo, origin + "/contact/?demo=one");
    const size = (src) =>
      statSync("out" + decodeURIComponent(new URL(src).pathname)).size;
    console.log(
      url.slice(origin.length),
      size(url + "index.html"),
      "HTML bytes",
      data.scripts.reduce((n, s) => n + size(s), 0),
      "JS bytes",
      data.schemas.length,
      "schemas",
    );
  }
  assert.deepEqual([...linked].sort(), pages.sort());
} finally {
  await browser.close();
}
