import { Breadcrumbs, OneDetails } from "../../components/OneDetails";
import { contentPages } from "../../oneContent";
import One from "../../components/One";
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
  return (
    <>
      <Breadcrumbs slug={slug} />
      <PageBody slug={slug} />
    </>
  );
}
function PageBody({ slug }: { slug: string }) {
  const entry = contentPages.find((page) => page.path === slug);
  if (entry) return <OneDetails content={entry.content} />;
  const p = products.find((item) => slug === "products/" + item.id);
  if (p?.id === "one") return <One />;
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
            <h1>Deevotics Work for attendance and workforce management</h1>
            <strong>{p.tag}</strong>
            <p>{p.desc}</p>
            <p>{p.problem}</p>
            <div className="flex flex-wrap gap-4">
              <a className="btn" href={"/contact/?demo=" + p.id}>
                Register Interest
              </a>
            </div>
            <h2>Planned features</h2> <List items={p.features} />
            <h2>Planned workflow</h2>
            <ol className="list-decimal pl-5">
              {p.steps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
            <h2>Design goals</h2>
            <p>{p.benefit}</p>
            <strong>Designed for</strong>
            <p>{p.audience}</p>
            <h2>Frequently asked questions</h2>
            <details>
              <summary>{p.question}</summary>
              <p>{p.answer}</p>
            </details>
            <details>
              <summary>When can I try Work?</summary>
              <p>
                Work is in preview. Register your interest to ask about
                availability and tell us which features you need.
              </p>
            </details>{" "}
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
            {slug === "services" && (
              <>
                <p>Choose a service to discuss your project with our team.</p>
                <Services full />
                <h2>How we deliver software</h2>
                <List
                  items={[
                    "Map the current workflow and agree on success criteria.",
                    "Review a prototype with the people who will use it.",
                    "Build and test in small releases.",
                    "Plan deployment, handover and ongoing support.",
                  ]}
                />
              </>
            )}
            {slug === "contact" && <Contact />}
            {slug === "privacy" && (
              <>
                <p>
                  Cloudflare hosts and protects this site. It may process IP
                  addresses, request logs and browser information to serve pages
                  and limit spam. Cloudflare Web Analytics may measure page
                  visits and performance. This measurement is separate from
                  Google Analytics.
                </p>
                <h2>Optional Google Analytics</h2>
                <p>
                  With your permission, Google Analytics 4 uses cookies to
                  measure page visits, product interest, link clicks and inquiry
                  outcomes. Google receives browser and device information and
                  processes your IP address. Our events use predefined page
                  paths and categories and exclude query strings, contact
                  details and message text. We disable Google Signals and ad
                  personalization. Change your choice in the footer at any time
                  to stop future collection. We store your choice in this
                  browser.
                </p>
                <h2>How we handle inquiries</h2>
                <p>
                  We collect your name, contact details, inquiry type and any
                  company, location, factory, product, service or message
                  details you provide. Cloudflare processes form submissions and
                  Resend forwards them to our business mailbox so our team can
                  respond. Please omit passwords and confidential records.
                </p>
                <h2>Retention and deletion</h2>
                <p>
                  The form does not create a website database record. Inquiry
                  copies may remain in email systems and provider logs. To ask
                  about retention or request access, correction or deletion,
                  email <a href={"mailto:" + site.email}>{site.email}</a> with
                  enough information to identify your inquiry.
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
                  Brand assets belong to their respective owners. These terms
                  cover only this website. SaaS subscriptions and development
                  engagements require separate agreements. For questions,
                  contact {site.email}.
                </p>
              </>
            )}
          </>
        )}
      </div>
      {["services", "about"].includes(slug) && <CTA />}
    </>
  );
}
