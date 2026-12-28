// Run after npm run build. Only the Google tag script may leave Chrome.
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ serviceWorkers: "block" });
  const base = "https://deevotics.com";
  const hits = [];
  const demoLocations = [];
  let scripts = 0,
    submissions = 0;
  await page.context().route("**/*", (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.pathname.endsWith("/collect")) {
      const params = url.searchParams;
      if (params.get("tid") === "G-0RPPC4ER6X") {
        for (const line of (request.postData() || "").split("\n")) {
          const event = new URLSearchParams(line).get("en") || params.get("en");
          if (event) hits.push(event);
          if (event === "request_demo_click")
            demoLocations.push(
              new URLSearchParams(line).get("ep.cta_location") ||
                params.get("ep.cta_location"),
            );
        }
      }
      return route.fulfill({ status: 204 });
    }
    if (
      url.hostname === "www.googletagmanager.com" &&
      request.resourceType() === "script"
    ) {
      scripts++;
      return route.continue();
    }
    if (url.origin !== base)
      return route.fulfill({ contentType: "text/html", body: "Destination" });
    if (url.pathname === "/api/inquiry") {
      submissions++;
      return submissions === 1
        ? route.fulfill({ status: 503, json: { ok: false } })
        : route.fulfill({ json: { ok: true } });
    }
    return route.fulfill({
      path:
        "out" +
        decodeURIComponent(url.pathname) +
        (url.pathname.endsWith("/") ? "index.html" : ""),
    });
  });
  page.setDefaultTimeout(12000);
  await page.goto(base + "/products/work/");
  await page.getByText("Decline analytics").click();
  await page.reload();
  await page.getByText("Analytics preferences (off)").click();
  assert.equal(scripts, 0);
  assert.deepEqual(hits, []);
  await page.getByText("Allow analytics").click();
  await page.waitForTimeout(4000);
  assert(hits.includes("view_product"));
  await page.goto(base + "/products/one/");
  await page.getByText("Analytics preferences (on)").waitFor();
  await page.locator('[data-event="request_demo_click"]').first().click();
  await page.waitForFunction(
    () => document.querySelector("[name=Product]")?.value === "one",
  );
  const send = page.locator("form button");
  await send.click();
  await page.getByText("Enter your name.").waitFor();
  assert.equal(submissions, 0);
  for (const [key, value] of Object.entries({
    Name: "Test",
    Company: "Demo",
    Email: "test@example.org",
    Phone: "+91 1234567890",
  })) {
    await page.fill("[name=" + key + "]", value);
  }
  await send.click();
  await page.getByText(/Delivery could not/).waitFor();
  await page.waitForTimeout(3500);
  assert(!hits.includes("generate_lead"));
  await send.click();
  await page.getByText(/accepted for delivery/).waitFor();
  await page.waitForTimeout(4000);
  assert.equal(submissions, 2);
  for (const event of [
    "customer_login_click",
    "whatsapp_click",
    "brochure_download",
  ]) {
    await page.goto(base + "/products/one/");
    await page.getByText("Analytics preferences (on)").waitFor();
    // Exercise dormant link handlers without adding public contact details or assets.
    if (event !== "customer_login_click")
      await page.evaluate((name) => {
        const link = document.createElement("a");
        link.href = "https://example.org/resource";
        link.target = "_blank";
        link.dataset.event = name;
        link.textContent = name;
        document
          .querySelector(name === "whatsapp_click" ? "footer" : "main")
          .append(link);
      }, event);
    const popup = page.waitForEvent("popup");
    await page
      .locator('[data-event="' + event + '"]')
      .first()
      .click();
    const destination = await popup;
    await destination.close();
    for (let i = 0; i < 60 && !hits.includes(event); i++)
      await page.waitForTimeout(200);
  }
  console.log("Captured GA4 events", hits);
  for (const name of ["page_view", "view_product", "form_start"])
    assert(hits.includes(name), name);
  assert.deepEqual(demoLocations, [
    "main",
    "inquiry_form",
    "inquiry_form",
    "inquiry_form",
  ]);
  for (const name of [
    "generate_lead",
    "inquiry_error",
    "customer_login_click",
    "whatsapp_click",
    "brochure_download",
  ])
    assert.equal(hits.filter((e) => e === name).length, 1, name);
} finally {
  await browser.close();
}
