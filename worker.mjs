import { validate, inbox } from "./src/inquiry.mjs";
const fail = (status) => Response.json({ ok: false }, { status });
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/inquiry") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return fail(405);
    if (request.headers.get("Origin") !== url.origin) return fail(403);
    if (request.headers.get("Content-Type") !== "application/json")
      return fail(415);
    try {
      const { success } = await env.INQUIRIES.limit({
        key: request.headers.get("CF-Connecting-IP") || "local",
      });
      if (!success) return fail(429);
      if (!request.body) return fail(400);
      const reader = request.body.getReader(),
        decoder = new TextDecoder();
      let size = 0,
        body = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 16384) {
          await reader.cancel();
          return fail(413);
        }
        body += decoder.decode(value, { stream: true });
      }
      let raw;
      try {
        raw = JSON.parse(body + decoder.decode());
      } catch {
        return fail(400);
      }
      if (!raw || raw.website || !/^([a-f0-9-]{36})$/i.test(String(raw.id)))
        return fail(400);
      const { errors, data } = validate(raw);
      if (Object.keys(errors).length)
        return Response.json({ errors }, { status: 422 });
      if (!env.RESEND_API_KEY || !env.INQUIRY_FROM) return fail(503);
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(10000),
        headers: {
          Authorization: "Bearer " + env.RESEND_API_KEY,
          "Content-Type": "application/json",
          "Idempotency-Key": "inquiry/" + raw.id,
        },
        body: JSON.stringify({
          from: env.INQUIRY_FROM,
          to: [inbox],
          reply_to: data.Email || undefined,
          subject: "Website inquiry · " + data.Inquiry,
          text: Object.entries(data)
            .filter(([, v]) => v)
            .map(([key, v]) => key + ": " + v)
            .join("\n"),
        }),
      });
      if (!result.ok || !(await result.json()).id) return fail(502);
      return Response.json({ ok: true });
    } catch {
      return fail(503);
    }
  },
};
