import Link from "next/link";
import { site, pages } from "../data";
import { features, guides, type Content } from "../oneContent";

export function DemoLink() {
  return (
    <Link
      data-event="request_demo_click"
      className="btn"
      href="/contact/?demo=one"
    >
      Request a Demo
    </Link>
  );
}
export function Breadcrumbs({ slug }: { slug: string }) {
  const crumbs = [
    ["", "Home"],
    ...(slug.startsWith("products/one/")
      ? [["products/one", "Deevotics One"]]
      : []),
    pages.find(([path]) => path === slug)!,
  ].map(([path, name]) => ({ name, href: path ? "/" + path + "/" : "/" }));
  return (
    <>
      <div
        className="wrap pt-5 text-sm"
        role="navigation"
        aria-label="Breadcrumb"
      >
        {crumbs.map(({ name, href }, i) =>
          i === crumbs.length - 1 ? (
            <span key={href}>{name}</span>
          ) : (
            <span key={href}>
              <a className="underline" href={href}>
                {name}
              </a>
              <span aria-hidden="true"> / </span>
            </span>
          ),
        )}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map(({ name, href }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: site.url + href,
            })),
          }),
        }}
      />
    </>
  );
}
export function Reading({ related }: { related?: string[] }) {
  return (
    <>
      <h2>
        {related ? "Related features" : "Explore furniture factory workflows"}
      </h2>
      <ul className="grid gap-3">
        {Object.entries(features)
          .filter(([key]) => !related || related.includes(key))
          .map(([key, f]) => (
            <li key={key}>
              <a className="underline" href={"/products/one/" + key + "/"}>
                {f.title}
              </a>
            </li>
          ))}
      </ul>
      {!related && (
        <>
          <h2>Factory guides</h2>
          {Object.entries(guides).map(([key, g]) => (
            <p key={key}>
              <a className="underline" href={"/resources/" + key + "/"}>
                {g.title}
              </a>
            </p>
          ))}
        </>
      )}
    </>
  );
}
export function OneDetails({ content }: { content: Content }) {
  return (
    <>
      <div className="wrap blockSection inner narrow">
        <small>{"steps" in content ? "Deevotics One" : "Factory guides"}</small>
        <h1>{content.title}</h1>
        {"steps" in content ? (
          <>
            <p>{content.problem}</p>
            <DemoLink />
            <h2>{content.heading}</h2>
            <ol className="list-decimal pl-5 grid gap-4">
              {content.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h2>On the factory floor</h2>
            <p>{content.example}</p>
            <h2>Frequently asked questions</h2>
            {content.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </>
        ) : (
          content.sections.map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))
        )}
        <Reading related={content.related} />
        <p className="mt-6">
          <a className="underline" href="/products/one/">
            Explore Deevotics One furniture manufacturing software
          </a>
        </p>
      </div>
      <section className="cta">
        <h2>See how Deevotics One handles your next order</h2>
        <p>
          Tell us what you make and which step you want to see. A sample cabinet
          or panel list is enough for a walkthrough.
        </p>
        <DemoLink />
      </section>
    </>
  );
}
