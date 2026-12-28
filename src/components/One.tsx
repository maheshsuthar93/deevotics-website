import Link from "next/link";
import Image from "next/image";
import { products, site, resources } from "../data";
import { List } from "./Sections";
const modules = [
  [
    "Quotation management",
    "Prepare PDF quotations, follow approvals and turn approved quotes into orders on production plans.",
  ],
  [
    "Customers and projects",
    "Keep jobs grouped by customer and project so the team can find the right order.",
  ],
  [
    "Orders, items and parts",
    "Break a wardrobe order into items, parts and individual pieces before you plan the cuts.",
  ],
  [
    "Panel cutting optimization",
    "Plan how parts fit on sheets to make better use of each panel.",
  ],
  [
    "Material and sheet inventory",
    "Check available sheets before allocating material to a job.",
  ],
  [
    "Offcut management",
    "Identify reusable leftovers for the next cutting plan before opening a new sheet.",
  ],
  [
    "Production tracking",
    "Check the progress of individual pieces without gathering updates from separate spreadsheets.",
  ],
  [
    "Piece labeling",
    "Match cut pieces to their orders when similar parts share a workbench.",
  ],
  [
    "Packaging and shipment",
    "Group pieces into packages and track what goes out for dispatch.",
  ],
  [
    "Multiple factories",
    "Manage production across factories under one company with licenses for the sites you need.",
  ],
];
const steps = [
  "Quotation",
  "Order",
  "Items and parts",
  "Cut optimization",
  "Material allocation",
  "Production",
  "Packaging",
  "Shipment",
];
const faq = [
  [
    "Can I use One just for quotations?",
    "Yes. The Quotation plan supports customers, PDF quotations and approvals without setting up a factory. Basic, Professional and Enterprise also support conversion to orders.",
  ],
  [
    "Can we check stock before cutting?",
    "Yes. Review material and sheet inventory as you plan the job.",
  ],
  [
    "Can we reuse leftover material?",
    "Track offcuts and check which pieces can be used for future cuts.",
  ],
  [
    "How do we get started?",
    "Tell us what you make and how you handle orders. We’ll discuss plan options, factory setup and the first workflow to evaluate.",
  ],
  [
    "Can we manage more than one factory?",
    "Yes. Tell us how many factories need access so we can discuss licensing.",
  ],
  [
    "What can we see in a demo?",
    "Request a walkthrough of your workflow, from a PDF quotation to cutting, production and dispatch. Mention any steps you want to focus on.",
  ],
];
export default function One() {
  const p = products[0];
  const demo = (
    <Link
      data-event="request_demo_click"
      className="btn"
      href="/contact/?demo=one"
    >
      Request a Demo
    </Link>
  );
  return (
    <>
      <section className="tint">
        <div className="wrap blockSection inner narrow">
          <Image
            src="/brand/deevotics-one-logo.svg"
            alt={p.name}
            width={350}
            height={60}
            priority
          />
          <h1>Furniture Manufacturing &amp; Production Management Software</h1>
          <strong>{p.tag}</strong>
          <p>
            Manage quotations, orders, sheet inventory, cutting plans,
            production and dispatch in one place.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {demo}
            <a className="btn outlineBtn" href="#features">
              Explore Features
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={p.url}
              data-event="customer_login_click"
            >
              Customer Login ↗
            </a>
          </div>
          {Object.entries(resources)
            .filter(
              ([, url]) =>
                /^https:\/\/[^/\s]+\/.+/.test(url) && URL.canParse(url),
            )
            .map(([key, url]) => (
              <p key={key}>
                <a
                  data-event={
                    key === "brochure" ? "brochure_download" : "video_click"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  href={url}
                >
                  {key === "video" ? "Watch the demo" : "Download the brochure"}
                </a>
              </p>
            ))}
        </div>
      </section>
      <div className="wrap blockSection inner">
        <h2>From quotation to shipment</h2>
        <ol className="grid gap-x-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li className="chip flex items-center gap-3" key={s}>
              <span className="font-bold">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <h2 id="features">What your team can manage</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {modules.map(([name, text]) => (
            <article key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <h2>Built for furniture and panel processing</h2>
        <List
          items={[
            "Modular furniture manufacturers",
            "Modular kitchen manufacturers",
            "Wardrobe and cabinet makers",
            "Panel processing factories",
            "CNC cutting service providers",
            "Furniture and woodworking businesses",
          ]}
        />
        <h2>Choosing a subscription</h2>
        <p>
          Start with a demo. We’ll review your quotation and production needs,
          discuss factory licensing and plan onboarding with you. Evaluation
          trials require manual approval.
        </p>
        <h2>Frequently asked questions</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <section className="cta">
        <h2>See Deevotics One in action</h2>
        <p>Which part of your next order would you like to walk through?</p>
        {demo}
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: p.name,
            url: site.url + "/products/one/",
            description: p.desc,
            applicationCategory: "BusinessApplication",
            featureList: modules.map(([n]) => n),
            publisher: {
              "@type": "Organization",
              name: site.name,
              url: site.url,
            },
            image: site.url + "/brand/one-card.png",
          }),
        }}
      />
    </>
  );
}
