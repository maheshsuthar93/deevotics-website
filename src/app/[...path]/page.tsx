import { products, pages, site } from "../../data";
import { Services, Expertise, CTA, List, seo } from "../../components/Sections";
import Contact from "../../components/Contact";
import Image from "next/image";
type Props = { params: Promise<{ path: string[] }> };
export function generateStaticParams() {
  return pages.slice(1).map(([s]) => ({ path: s.split("/") }));
}
export async function generateMetadata({ params }: Props) {
  return seo((await params).path.join("/"));
}
export default async function Page({ params }: Props) {
  const slug = (await params).path.join("/");
  const p = products.find((item) => slug === "products/" + item.id);
  return (
    <>
      <div
        className={
          "wrap blockSection inner " + (slug === "services" ? "" : "narrow")
        }
      >
        {p ? (
          <>
            <Image
              src={"/brand/deevotics-" + p.id + "-logo.svg"}
              width={400}
              height={68}
              alt={p.name}
            />
            {p.status && <b>{p.status}</b>}
            <h1>{p.tag}</h1>
            <p>{p.desc}</p>
            <p>{p.problem}</p>
            <div className="flex flex-wrap gap-4">
              <a className="btn" href={"/contact/?demo=" + p.id}>
                Request Demo
              </a>
              {!p.status && p.url && (
                <a className="btn outlineBtn" href={p.url}>
                  Launch {p.name}
                </a>
              )}
            </div>
            {/* Insert verified product screenshot here. */}
            <h2>{p.status ? "Planned features" : "Features"}</h2>
            <List items={p.features} />
            <h2>How it works</h2>
            <ol className="list-decimal pl-5">
              {p.steps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
            <h2>Business benefits</h2>
            <p>{p.benefit}</p>
            <strong>Designed for</strong>
            <p>{p.audience}</p>
            <h2>Frequently asked questions</h2>
            {p.id === "one" && (
              <details>
                <summary>Can I use Deevotics One just for quotations?</summary>
                <p>
                  Yes. The Quotation plan lets you manage customers, prepare PDF
                  quotations and track approvals without setting up a factory.
                  Basic, Professional and Enterprise also let you convert
                  approved quotations into orders.
                </p>
              </details>
            )}
            <details>
              <summary>{p.question}</summary>
              <p>{p.answer}</p>
            </details>
            <details>
              <summary>How do I arrange a demo?</summary>
              <p>
                Use Request Demo to share your workflow and preferred time.{" "}
                {p.status
                  ? "Demo availability is subject to release readiness."
                  : "Include the production steps you would like to explore."}
              </p>
            </details>
            {!p.status && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "SoftwareApplication",
                    name: p.name,
                    url: p.url,
                    description: p.desc,
                    applicationCategory: "BusinessApplication",
                  }),
                }}
              />
            )}
          </>
        ) : (
          <>
            <small>{site.name}</small>
            <h1>{pages.find(([s]) => s === slug)?.[1]}</h1>
            {slug === "about" && (
              <>
                <p>
                  Deevotics Technologies builds custom software and SaaS
                  products for startups, growing businesses and enterprises in
                  India and internationally.
                </p>
                <h2>Our mission</h2>
                <p>
                  Make daily work simpler by connecting the tools people use to
                  plan, produce and deliver.
                </p>
                <h2>Our vision</h2>
                <p>
                  Businesses should be able to expand to new teams, markets and
                  devices without replacing their core software.
                </p>
                <h2>Core values and engineering philosophy</h2>
                <p>
                  We value clarity, ownership and practical design. We start
                  with the people doing the work, test changes against real
                  tasks and keep components independent so teams can maintain
                  and scale them over time.
                </p>
                <Expertise />
              </>
            )}
            {slug === "services" && <Services full />}
            {slug === "contact" && <Contact />}
            {slug === "privacy" && (
              <>
                <p>
                  This website uses no advertising cookies or analytics scripts.
                  The hosting provider may process network information such as
                  IP addresses and request logs to deliver and protect the site.
                </p>
                <h2>Contact information</h2>
                <p>
                  The form prepares an email locally. We receive your
                  information when you send the message and use it to respond to
                  your inquiry. Avoid including passwords or confidential
                  records. To request access, correction or deletion, email{" "}
                  {site.email}.
                </p>
              </>
            )}
            {slug === "terms" && (
              <>
                <p>
                  This website provides information about Deevotics services and
                  software. Product plans may change. Demo requests and
                  inquiries do not create a service agreement.
                </p>
                <h2>Use of this site</h2>
                <p>
                  Use this site lawfully and avoid disrupting access for others.
                  Brand assets belong to their respective owners. Separate
                  agreements may govern applications and development services.
                  For questions, contact {site.email}.
                </p>
              </>
            )}
          </>
        )}
      </div>
      {slug !== "contact" && <CTA />}
    </>
  );
}
