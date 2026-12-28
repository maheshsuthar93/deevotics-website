"use client";
import { products, services, site } from "../data";
import { limits, types, validate, serviceIds } from "../inquiry.mjs";
import { useSyncExternalStore, useState, useRef } from "react";
import { track } from "../analytics";
const subscribe = () => () => {};
export default function Contact() {
  const query = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  return <InquiryForm key={query} query={query} />;
}
function InquiryForm({ query }: { query: string }) {
  const params = new URLSearchParams(query);
  const requested = params.get("demo");
  const initialProduct =
    requested === "work"
      ? "work"
      : requested === "one" || requested === "quote"
        ? "one"
        : "";
  const selected = params.get("service");
  const initialService =
    !initialProduct && serviceIds.includes(selected) ? selected : "";
  const [kind, setKind] = useState(
    initialProduct === "one"
      ? "Product Demo"
      : initialProduct
        ? "Product Inquiry"
        : initialService
          ? "Software Development"
          : "",
  );
  const [product, setProduct] = useState(initialProduct);
  const [service, setService] = useState(initialService);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const busy = useRef(false),
    started = useRef(false),
    id = useRef("");
  const demo = kind === "Product Demo",
    isProduct = kind.startsWith("Product");
  function attrs(name: string) {
    return {
      name,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }
  function error(name: string) {
    return (
      errors[name] && (
        <span className="block text-red-800" id={name + "-error"}>
          {errors[name]}
        </span>
      )
    );
  }
  function field(
    name: string,
    label: string,
    autoComplete?: string,
    required = false,
    type = "text",
  ) {
    return (
      <label>
        {label}
        {required ? " *" : ""}
        <input
          {...attrs(name)}
          required={required}
          type={type}
          autoComplete={autoComplete}
          maxLength={limits[name]}
        />
        {error(name)}
      </label>
    );
  }
  function start() {
    if (started.current) return;
    started.current = true;
    track("form_start", { kind, product, service });
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current || status === "sent") return;
    start();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const { errors } = validate(raw);
    setErrors({ ...errors });
    if (Object.keys(errors).length) {
      setStatus("Check the highlighted fields.");
      requestAnimationFrame(() =>
        form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(),
      );
      return;
    }
    busy.current = true;
    setDraft("");
    setStatus("Sending…");
    try {
      id.current ||= crypto.randomUUID();
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, id: id.current }),
        signal: AbortSignal.timeout(16000),
      });
      if (response.status === 404 || response.status === 405)
        throw new Error("offline");
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        if (result.errors) setErrors(result.errors);
        throw new Error(String(response.status));
      }
      setStatus("sent");
      track("generate_lead", { kind, product, service });
    } catch (err) {
      const body = Object.entries(raw)
        .filter(([key, value]) => key in limits && value)
        .map(([key, value]) => key + ": " + value)
        .join("\r\n");
      setDraft(
        "mailto:" +
          site.email +
          "?subject=" +
          encodeURIComponent("Website inquiry · " + raw.Inquiry) +
          "&body=" +
          encodeURIComponent(body),
      );
      if (err instanceof Error && err.message === "offline")
        setStatus(
          "Online submission is unavailable. Send your inquiry by email below.",
        );
      else
        setStatus(
          err instanceof Error && err.message === "429"
            ? "Too many requests. Try again in a minute."
            : "Delivery could not be confirmed. Retry or email us directly.",
        );
      track("inquiry_error", { kind, product, service });
    } finally {
      busy.current = false;
    }
  }
  return (
    <>
      <p>
        Email <a href={"mailto:" + site.email}>{site.email}</a> or use this
        form. Include an email address or phone number. Fields marked * are
        required.
      </p>
      <div role="status">
        {status === "sent"
          ? "Thank you. Your inquiry was accepted for delivery."
          : status}
      </div>
      {draft && (
        <p>
          <button
            type="button"
            className="btn outlineBtn"
            onClick={() => {
              window.location.href = draft;
            }}
          >
            Open email draft
          </button>{" "}
          Review your details and press Send in your email app.
        </p>
      )}
      {status !== "sent" && (
        <form
          method="post"
          action="/api/inquiry"
          noValidate
          onSubmit={submit}
          onFocus={start}
          onChange={() => {
            start();
            setDraft("");
            id.current = "";
            setStatus("");
            setErrors({});
          }}
        >
          <fieldset
            disabled={status === "Sending…"}
            className="mt-5 grid min-w-0 gap-5 sm:grid-cols-2"
          >
            <input
              hidden
              tabIndex={-1}
              autoComplete="off"
              name="website"
              aria-label="Leave blank"
            />
            <label>
              Inquiry type *
              <select
                required
                {...attrs("Inquiry")}
                value={kind}
                onChange={(e) => {
                  setKind(e.target.value);
                  setProduct("");
                  setService("");
                }}
              >
                <option value="">Select inquiry</option>
                {types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              {error("Inquiry")}
            </label>
            {isProduct && (
              <label>
                Product *
                <select
                  required
                  {...attrs("Product")}
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                >
                  <option value="">Select product</option>
                  {products
                    .filter((p) => !demo || !p.status)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} {p.status}
                      </option>
                    ))}
                </select>
                {error("Product")}
              </label>
            )}
            {kind === "Software Development" && (
              <label>
                Service *
                <select
                  required
                  {...attrs("Service")}
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="">Select service</option>
                  {services.map(([, name], i) => (
                    <option value={serviceIds[i]} key={name}>
                      {name}
                    </option>
                  ))}
                </select>
                {error("Service")}
              </label>
            )}
            {field("Name", "Full name", "name", true)}
            {field("Company", "Company name", "organization", demo)}
            {field("Email", "Email", "email", false, "email")}
            {field("Phone", "Phone number", "tel", false, "tel")}
            {field("City", "City", "address-level2")}
            {product === "one" && field("Factories", "Number of factories")}
            <label className="sm:col-span-2">
              Message {!demo && product !== "work" ? "*" : "(optional)"}
              <textarea
                {...attrs("Message")}
                required={!demo && product !== "work"}
                rows={5}
                maxLength={limits.Message}
              />
              {error("Message")}
            </label>
            <p className="sm:col-span-2">
              We use these details to respond. Please omit confidential records.{" "}
              <a href="/privacy/">Privacy Policy</a>
            </p>
            <button
              className="btn"
              onClick={
                demo
                  ? () =>
                      track("request_demo_click", { kind, product, service })
                  : undefined
              }
            >
              {status === "Sending…"
                ? status
                : demo
                  ? "Request a Demo"
                  : product === "work"
                    ? "Register Interest"
                    : "Send inquiry"}
            </button>
          </fieldset>
        </form>
      )}
    </>
  );
}
