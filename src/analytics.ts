import { pages, products, services, site } from "./data";
import { serviceIds, types } from "./inquiry.mjs";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const measurementId =
  process.env.NODE_ENV === "production" && id && /^G-[A-Z0-9]+$/.test(id)
    ? id
    : "";
export const preference = "deevotics.analytics";
type Inquiry = { kind: string; product: string; service: string };
type EventArgs =
  | ["request_demo_click", Inquiry]
  | ["page_view" | "view_product"]
  | ["form_start" | "generate_lead" | "inquiry_error", Inquiry]
  | [
      (
        | "request_demo_click"
        | "customer_login_click"
        | "whatsapp_click"
        | "brochure_download"
        | "video_click"
      ),
      "header" | "main" | "footer",
    ];

declare global {
  interface Window {
    gtag?: typeof command;
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}
let active = false;
let configured = false;
let previous = "";
function command(...args: unknown[]) {
  if (!args.length || (!active && args[0] !== "consent")) return;
  // Google tag consumes the arguments object, including commands queued before load.
  // eslint-disable-next-line prefer-rest-params -- gtag expects IArguments, not an array
  (window.dataLayer ??= []).push(arguments);
}
export function consent(allowed: boolean) {
  if (active === allowed) return;
  active = allowed && !!measurementId;
  window[`ga-disable-${measurementId}`] = !active;
  if (active) {
    window.dataLayer ??= [];
    window.gtag = command;
  }
  if (configured)
    command("consent", "update", {
      analytics_storage: active ? "granted" : "denied",
    });
  // Queue configuration before React mounts the external script.
  if (active) visit();
}
function currentPage() {
  const path = location.pathname.replace(/\/$/, "").slice(1);
  return pages.find(([slug]) => slug === path);
}
function metadata([slug, title]: string[]) {
  const source_page = slug ? "/" + slug + "/" : "/";
  return {
    source_page,
    page_location: site.url + source_page,
    page_title: title,
    page_referrer: "",
  };
}
export function visit() {
  const page = currentPage();
  if (!active || !page) {
    previous = "";
    return;
  }
  const fields = metadata(page);
  if (previous === fields.source_page) return;
  previous = fields.source_page;
  if (!configured) {
    command("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    command("set", { ...fields, send_page_view: false });
    command("js", new Date());
    command("config", measurementId, {
      ...fields,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    configured = true;
  } else command("set", fields);
  track("page_view");
  if (products.some((p) => page[0] === "products/" + p.id))
    track("view_product");
}
export function track(...[event, context]: EventArgs) {
  if (!active || !configured) return;
  const page = currentPage();
  if (!page) return;
  const inquiry = typeof context === "object" ? context : undefined;
  const product = products.find((p) =>
    inquiry
      ? p.id === inquiry.product
      : event === "request_demo_click"
        ? p.id === "one"
        : page[0] === "products/" + p.id ||
          page[0].startsWith("products/" + p.id + "/"),
  );
  const service = services[serviceIds.indexOf(inquiry?.service ?? "")];
  command("event", event, {
    ...metadata(page),
    ...(product && { product_name: product.name }),
    ...(inquiry &&
      event === "request_demo_click" && { cta_location: "inquiry_form" }),
    ...(typeof context === "string" && { cta_location: context }),
    ...(inquiry &&
      types.includes(inquiry.kind) && { inquiry_type: inquiry.kind }),
    ...(service && { service_name: service[1] }),
  });
}
