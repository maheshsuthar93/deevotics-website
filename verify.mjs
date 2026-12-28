import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext();
const page = await context.newPage();
const base = "http://127.0.0.1:4381";
await context.route(base + "/**", (route) => {
  const path = decodeURI(new URL(route.request().url()).pathname);
  return route.fulfill({
    path: "out" + path + (path.endsWith("/") ? "index.html" : ""),
  });
});
let scripts = 0;
await context.route("https://www.googletagmanager.com/**", (route) => {
  scripts++;
  return route.fulfill({ contentType: "application/javascript", body: "" });
});
const events = () =>
  page.evaluate(() =>
    (window.dataLayer || [])
      .filter((args) => args[0] === "event")
      .map((args) => args[1]),
  );
try {
  const paths = Array.from(
    readFileSync("out/sitemap.xml", "utf8").matchAll(
      /<loc>https:\/\/deevotics.com(.*?)<\/loc>/g,
    ),
    (match) => match[1],
  );
  for (const path of [...paths, "/products/work/"]) {
    await page.goto(base + path);
    assert.equal(
      await page.locator("link[rel=canonical]").getAttribute("href"),
      "https://deevotics.com" + path,
    );
    assert(await page.locator('meta[property="og:title"]').count());
    for (const url of await page
      .locator("a")
      .evaluateAll((as) => as.map((a) => a.href))) {
      if (url.startsWith(base))
        assert(existsSync("out" + new URL(url).pathname + "index.html"), url);
    }
    for (const width of [360, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 930 });
      const issues = await page.evaluate(async () => {
        await document.fonts.ready;
        const problems = [];
        for (const el of document.querySelectorAll(
          "h1,h2,h3,p,li,nav a,.btn,input,select,textarea,small,footer a",
        )) {
          if (!el.getClientRects().length) continue;
          const style = getComputedStyle(el);
          const family = el.matches("h1,h2,h3")
            ? "--font-heading"
            : "--font-body";
          const expected = style
            .getPropertyValue(family)
            .split(",")[0]
            .trim()
            .replaceAll('"', "");
          if (
            !expected ||
            !style.fontFamily.startsWith(expected) ||
            el.scrollWidth > el.clientWidth + 1
          ) {
            problems.push([
              el.tagName,
              el.textContent.slice(0, 35),
              style.fontFamily,
              expected,
              el.scrollWidth,
              el.clientWidth,
            ]);
          }
        }
        return problems;
      });
      assert.deepEqual(issues, [], path + width + JSON.stringify(issues));
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + width,
      );
    }
    const violations = (await new AxeBuilder({ page }).analyze()).violations;
    assert.deepEqual(
      violations.map((v) => [v.id, v.nodes[0].target]),
      [],
      path,
    );
    console.log(path, "passed");
    if (path === "/") await page.screenshot({ path: "/tmp/deevcheck.png" });
  }
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(base + "/contact/?demo=quote");
  await page.waitForFunction(
    () => document.querySelector("[name=Product]")?.value === "one",
  );
  await page.goto(base);
  assert.equal(await page.locator("#products article").count(), 2);
  await page.locator(".toggle").click();
  await page.locator("nav summary").click();
  await page.locator("nav details a").getByText("Deevotics One").click();
  assert.equal(scripts, 0);
  assert(
    await page
      .getByText("Allow analytics")
      .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
  );
  assert(await page.evaluate(() => !window.gtag && !window.dataLayer));
  await page.getByText("Decline analytics").click();
  await page.getByText("Analytics preferences (off)").waitFor();
  await page.reload();
  await page.getByText("Analytics preferences (off)").waitFor();
  assert(await page.evaluate(() => !window.gtag && !window.dataLayer));
  assert.deepEqual(await events(), []);
  await page.getByText("Analytics preferences (off)").click();
  await page.getByText("Allow analytics").click();
  await page.waitForFunction(
    () => typeof window.gtag === "function" && window.dataLayer?.length,
  );
  assert.deepEqual(await events(), ["page_view", "view_product"]);
  await page.getByText("Request a Demo", { exact: true }).first().click();
  await page.waitForFunction(
    () => document.querySelector("[name=Product]")?.value === "one",
  );
  assert.equal(
    await page.locator("form").evaluate((f) => f.checkValidity()),
    false,
  );
  for (const [k, v] of Object.entries({
    Name: "Test",
    Email: "test@example.org",
    Company: "Demo",
    Phone: "+91 1234567890",
  }))
    await page.fill("[name=" + k + "]", v);
  assert(await page.locator("form").evaluate((f) => f.checkValidity()));

  let calls = 0,
    key;
  await page.route("**/api/inquiry", (route) => {
    const id = route.request().postDataJSON().id;
    if (!calls++) {
      key = id;
      return route.fulfill({ status: 503, json: { ok: false } });
    }
    assert.equal(key, id);
    if (calls === 2) return route.fulfill({ status: 404, body: "Not found" });
    return route.fulfill({ json: { ok: true } });
  });
  await page.locator("form button").click();
  await page.getByText(/Delivery could not/).waitFor();
  await page.locator("form button").click();
  await page.getByText(/Online submission is unavailable/).waitFor();
  assert(
    await page.getByRole("button", { name: "Open email draft" }).isVisible(),
  );
  assert.equal(await page.inputValue("[name=Company]"), "Demo");
  await page.locator("form button").click();
  await page.getByText(/accepted for delivery/).waitFor();
  assert.deepEqual(await events(), [
    "page_view",
    "view_product",
    "request_demo_click",
    "page_view",
    "form_start",
    "request_demo_click",
    "inquiry_error",
    "request_demo_click",
    "inquiry_error",
    "request_demo_click",
    "generate_lead",
  ]);
  assert.doesNotMatch(
    await page.evaluate(() => JSON.stringify(window.dataLayer)),
    /test@example|1234567890|demo=one|Test|Mailto/i,
  );
  for (const path of paths.filter(
    (path) =>
      path.startsWith("/resources/") ||
      (path.startsWith("/products/one/") && path !== "/products/one/"),
  )) {
    await page.goto(base + path);
    await page.getByText("Analytics preferences (on)").waitFor();
    await page
      .locator('main [data-event="request_demo_click"]')
      .first()
      .click();
    await page.waitForFunction(
      () => document.querySelector("[name=Product]")?.value === "one",
    );
    await page.waitForFunction(
      () =>
        window.dataLayer?.filter((item) => item[1] === "page_view").length ===
        2,
    );
    assert.deepEqual(
      await events(),
      ["page_view", "request_demo_click", "page_view"],
      path,
    );
    assert.equal(
      await page.evaluate(
        () =>
          window.dataLayer.find((item) => item[1] === "request_demo_click")[2]
            .source_page,
      ),
      path,
    );
  }
  await page.goto(base + "/contact/?demo=work");
  await page.locator("[name=Product]").waitFor();
  assert.equal(await page.inputValue("[name=Product]"), "work");
  await page.goto(base + "/contact/?service=mobile");
  await page.locator("[name=Service]").waitFor();
  assert.equal(await page.inputValue("[name=Service]"), "mobile");
  await page.locator("form button").click();
  await page.getByText("Enter your name.").waitFor();
  assert.deepEqual(await events(), ["page_view", "form_start"]);
  await page.getByText("Analytics preferences (on)").click();
  await page.getByText("Decline analytics").click();
  await page.getByText("Analytics preferences (off)").waitFor();
  await page.reload();
  await page.getByText("Analytics preferences (off)").waitFor();
  assert(await page.evaluate(() => !window.gtag && !window.dataLayer));
  await page.goto(base + "/products/one/");
  await page.locator("main summary").first().press("Enter");
  assert(
    await page
      .locator("main details")
      .first()
      .evaluate((el) => el.open),
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator("nav summary").press("Enter");
  await page.keyboard.press("Escape");
  assert(!(await page.locator("nav details").evaluate((el) => el.open)));
  assert.deepEqual(await events(), []);
  console.log("Navigation, forms and retry passed");
} finally {
  await browser.close();
}
