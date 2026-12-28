import { contentPages } from "../oneContent";
import { preview } from "../data";
import { ArrowRight, Check } from "lucide-react";
import { serviceIds } from "../inquiry.mjs";
import {
  founderBio,
  services,
  values,
  tech,
  site,
  pages,
  products,
  intro,
} from "../data";
export function seo(s: string) {
  const content = contentPages.find((page) => page.path === s)?.content;
  const product = products.find(
    (p) => s === "products/" + p.id || s.startsWith("products/" + p.id + "/"),
  );
  const title = content
    ? content.title +
      (s.startsWith("resources/") ? " | Deevotics" : " | Deevotics One")
    : {
        "products/one": "Furniture Manufacturing Software | Deevotics One",
        "products/work":
          "Attendance & Workforce Management Preview | Deevotics Work",
        services:
          "Custom Software Development Services | Deevotics Technologies",
        contact: "Request a Demo or Discuss a Project | Deevotics Technologies",
      }[s] ||
      (s
        ? pages.find(([a]) => a === s)?.[1]
        : "Software Development & SaaS Products") +
        " | " +
        site.name;
  const description =
    content?.description ||
    product?.desc ||
    (
      {
        about:
          "Meet Deevotics Technologies and learn how our team builds custom business software and SaaS products for manufacturers and growing companies.",
        services:
          "Explore custom development, cloud deployment, consulting and support.",
        contact:
          "Request a Deevotics One demo for your furniture factory, discuss a custom software project or contact our team for technical support.",
        terms: "Terms for using the Deevotics website.",
        privacy:
          "How Deevotics handles website inquiries and visitor information.",
      } as Record<string, string>
    )[s] ||
    intro;
  const url = site.url + "/" + (s ? s + "/" : "");
  const social = {
    title,
    description,
    images: [
      site.url +
        (product
          ? "/brand/" + product.id + "-card.png"
          : "/brand/linkedin-cover.png"),
    ],
  };
  return {
    title,
    description,
    robots: s === preview ? { index: false, follow: true } : undefined,
    alternates: { canonical: url },
    openGraph: {
      ...social,
      url,
      siteName: site.name,
      type: s.startsWith("resources/") ? "article" : "website",
    },
    twitter: { ...social, card: "summary_large_image" as const },
  };
}
export function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>
          <Check size={17} />
          {t}
        </li>
      ))}
    </ul>
  );
}
export function Services({ full = false }) {
  return (
    <div
      className={"grid gap-5 md:grid-cols-2 " + (full ? "" : "lg:grid-cols-4")}
    >
      {services.map(([Icon, n, d, c, t], i) => (
        <article key={n} id={"service-" + i}>
          <Icon className="text-blue-700 mb-5" size={30} />
          {full ? <h2>{n}</h2> : <h3>{n}</h3>}
          <p>{d}</p>
          {full && (
            <>
              <p>{c}</p>
              <p>
                <strong>Example</strong> ·{" "}
                {
                  [
                    "Purchase approvals with spending limits",
                    "A field inspection app that saves visits offline",
                    "A customer portal for order status",
                    "Account setup for a subscription platform",
                    "A stock sync between sales and warehouse tools",
                    "A staged release with a rollback plan",
                    "A review of slow reporting queries",
                    "Regression tests for recurring billing errors",
                  ][i]
                }
              </p>
              <p>
                <strong>Technologies</strong> · {t}
              </p>
            </>
          )}
          <a
            href={
              full
                ? "/contact/?service=" + serviceIds[i]
                : "/services/#service-" + i
            }
          >
            {full
              ? "Discuss your project"
              : "Explore " +
                [
                  "custom software",
                  "mobile apps",
                  "web apps",
                  "SaaS products",
                  "backend services",
                  "cloud solutions",
                  "consulting",
                  "software support",
                ][i]}{" "}
            <ArrowRight size={17} />
          </a>
        </article>
      ))}
    </div>
  );
}
export function Expertise() {
  return (
    <>
      <h2>Why Deevotics</h2>
      <p>
        We build custom applications and develop our own SaaS products. In{" "}
        <a className="underline" href="/products/one/">
          Deevotics One
        </a>
        , that means connecting customer orders to the pieces a factory cuts,
        labels and ships.
      </p>
      {founderBio && (
        <>
          <h3>Engineering experience</h3>
          <p>{founderBio}</p>
        </>
      )}
      <List items={values} />
      <h2>Technology expertise</h2>
      <div className="flex flex-wrap gap-3">
        {tech.map((t) => (
          <span className="chip" key={t}>
            {t}
          </span>
        ))}
      </div>
    </>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <h2>Let’s Build Something Great Together</h2>
      <p>
        Whether you need a custom software solution or a ready-to-use SaaS
        product, we can help you move your business forward.
      </p>
      <a className="btn" href="/contact/">
        Contact Us <ArrowRight size={18} />
      </a>
    </section>
  );
}
