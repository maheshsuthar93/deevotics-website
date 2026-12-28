import assert from "node:assert/strict";
import test from "node:test";
import worker from "./worker.mjs";
const origin = "https://deevotics.com";
const env = {
  INQUIRIES: { limit: async () => ({ success: true }) },
  RESEND_API_KEY: "test",
  INQUIRY_FROM: "test@example.org",
};
const demo = {
  id: crypto.randomUUID(),
  Name: "Test",
  Company: "Sample",
  Inquiry: "Product Demo",
  Product: "one",
  Phone: "+91 1234567890",
};
async function send(change = {}, bindings = env) {
  return worker.fetch(
    new Request(origin + "/api/inquiry", {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: JSON.stringify({ ...demo, ...change }),
    }),
    bindings,
  );
}
test("reject invalid leads and abuse before provider delivery", async () => {
  for (const fields of [
    { Phone: "" },
    { Phone: "-------" },
    { Company: " " },
    { Email: "test@example.org\nCc: x" },
    { Factories: "-1" },
    { Product: "work" },
    {
      Inquiry: "Software Development",
      Product: "",
      Service: "unknown",
      Message: "Hi",
    },
  ])
    assert.equal((await send(fields)).status, 422);
  assert.equal((await send({ website: "spam" })).status, 400);
  assert.equal((await send({ Message: "x".repeat(17000) })).status, 413);
  assert.equal(
    (
      await send(
        {},
        { ...env, INQUIRIES: { limit: async () => ({ success: false }) } },
      )
    ).status,
    429,
  );
  assert.equal((await send({}, { ...env, RESEND_API_KEY: "" })).status, 503);
});
test("delivery requires provider acceptance", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({}, { status: 503 }),
  );
  assert.equal((await send()).status, 502);
  mock.mock.mockImplementation(async () => Response.json({ id: "accepted" }));
  assert.deepEqual(await (await send()).json(), { ok: true });
  assert.equal(
    mock.mock.calls[0].arguments[1].headers["Idempotency-Key"],
    mock.mock.calls[1].arguments[1].headers["Idempotency-Key"],
  );
  await send({
    Email: "test@example.org",
    Phone: "",
    Inquiry: "Software Development",
    Product: "",
    Service: "web",
    Message: "Portal",
  });
  const mail = JSON.parse(mock.mock.calls[2].arguments[1].body);
  assert.equal(mail.reply_to, "test@example.org");
  assert.deepEqual(mail.to, ["hello@deevotics.com"]);
});
