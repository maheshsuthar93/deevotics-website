import {
  CodeXml,
  Smartphone,
  PanelsTopLeft,
  Boxes,
  Network,
  Cloud,
  Workflow,
  LifeBuoy,
} from "lucide-react";
export const site = {
  name: "Deevotics Technologies",
  url: "https://deevotics.com",
  email: "hello@deevotics.com",
  tagline: "Technology that evolves with you.",
};
export const intro =
  "We build scalable software solutions and intelligent SaaS products that simplify operations, improve productivity and help businesses grow.";
export const nav = [
  ["", "Home"],
  ["about", "About Us"],
  ["services", "Services"],
  ["contact", "Contact Us"],
];
export const legal = [
  ["privacy", "Privacy Policy"],
  ["terms", "Terms of Service"],
];
export const products = [
  {
    id: "one",
    name: "Deevotics One",
    color: "#2455D6",
    status: "",
    url: "https://one.deevotics.com",
    tag: "Optimize. Produce. Deliver.",
    desc: "Manufacturing and production management software.",
    problem:
      "When orders, cutting plans and stock records live in different places, usable material gets overlooked. One connects each job to the sheets, parts and packages it needs.",
    features: [
      "Cut optimization",
      "Order and project management",
      "Material and sheet inventory",
      "Offcut management",
      "Production tracking",
      "Piece labeling",
      "Packaging and shipment management",
    ],
    steps: [
      "Enter an order and list the pieces required.",
      "Plan cuts against available sheets and reusable offcuts.",
      "Label finished pieces and track packages through shipment.",
    ],
    benefit: "Reduce waste and trace each piece back to its order.",
    audience: "Manufacturing, furniture and woodworking",
    question: "Can we reuse leftover material?",
    answer:
      "Offcut management lets you keep track of reusable pieces for future cutting plans.",
  },
  {
    id: "work",
    name: "Deevotics Work",
    color: "#0E9F8E",
    status: "Preview",
    url: "https://work.deevotics.com",
    tag: "Manage people. Simplify work.",
    desc: "Attendance and workforce management software for teams across industries.",
    problem:
      "Paper registers make it difficult to reconcile hours across shifts and locations. Work is designed to bring employee records, time entries and reports together.",
    features: [
      "Employee management",
      "Attendance tracking",
      "Multiple shift management",
      "Overtime management",
      "Mobile attendance",
      "Kiosk attendance",
      "Offline attendance",
      "Biometric integration",
      "Attendance reports",
    ],
    steps: [
      "Organize employees by shift.",
      "Collect time entries at the workplace or in the field.",
      "Review hours and overtime before preparing reports.",
    ],
    benefit:
      "Spend less time reconciling registers and spot gaps in shift coverage.",
    audience:
      "Manufacturing, retail, logistics, education and professional services",
    question: "Will my biometric device work?",
    answer:
      "Compatibility depends on the model. Include the device and your attendance setup in your inquiry so we can assess it.",
  },
  {
    id: "quote",
    name: "Deevotics Quote",
    color: "#7C3AED",
    status: "Coming Soon",
    url: "",
    tag: "Estimate. Quote. Convert.",
    desc: "Estimation and quotation management software.",
    problem:
      "Copying costs between spreadsheets and proposals makes revisions error-prone. Quote will bring estimates and customer documents into one workflow.",
    features: [
      "Customer management",
      "Product and service estimation",
      "Cost calculation",
      "Professional quotations",
      "Quotation PDF generation",
      "Quotation tracking",
    ],
    steps: [
      "Choose a customer and list products or services.",
      "Review calculated costs and prepare the quotation.",
      "Generate a PDF and track the quote through follow-up.",
    ],
    benefit:
      "Keep calculations consistent and make follow-ups easier to manage.",
    audience: "Retail and wholesale, manufacturing and professional services",
    question: "When can I use Quote?",
    answer:
      "A release date has yet to be confirmed. Contact us to register interest.",
  },
];
export const services = [
  [
    CodeXml,
    "Custom Software Development",
    "Replace spreadsheet handoffs with a workflow tailored to your operations.",
    "Map approval rules, build internal tools and connect existing business systems so staff enter data once.",
    "TypeScript, Node.js, PostgreSQL",
  ],
  [
    Smartphone,
    "Mobile Application Development",
    "Give field teams and customers access to essential tasks on the move.",
    "Design Android and iOS experiences with offline storage, notifications and device integration to keep work moving through connection gaps.",
    "Flutter, Kotlin Multiplatform, React Native",
  ],
  [
    PanelsTopLeft,
    "Web Application Development",
    "Make orders, records and decisions accessible in a browser.",
    "Build responsive portals, dashboards and accessible forms that let customers check progress without calling support.",
    "React, Next.js, TypeScript",
  ],
  [
    Boxes,
    "SaaS Product Development",
    "Turn a repeatable business process into a hosted product.",
    "Plan tenant isolation, account permissions and onboarding so new organizations can join without a separate deployment.",
    "Next.js, Node.js, PostgreSQL",
  ],
  [
    Network,
    "Backend and API Development",
    "Keep data consistent across applications.",
    "Design data models, documented APIs and scheduled imports to reduce manual reconciliation between tools.",
    "Node.js, TypeScript, PostgreSQL",
  ],
  [
    Cloud,
    "Cloud and Deployment Solutions",
    "Release updates with a repeatable deployment process.",
    "Configure environments, automated builds, monitoring and rollback procedures to shorten recovery time.",
    "Cloudflare, DigitalOcean, Firebase",
  ],
  [
    Workflow,
    "Software Architecture and Consulting",
    "Identify bottlenecks before investing in a rebuild.",
    "Review code, database queries and service boundaries to prioritize improvements by business risk and cost.",
    "PostgreSQL, React, Node.js",
  ],
  [
    LifeBuoy,
    "Software Maintenance and Support",
    "Keep critical applications dependable as platforms change.",
    "Investigate incidents, upgrade dependencies and add regression tests to prevent recurring failures.",
    "Flutter, Next.js, Node.js",
  ],
] as const;
export const values = [
  "Engineering-led development",
  "Scalable software architecture",
  "Business-focused solutions",
  "Cross-platform expertise",
  "Long-term maintainability",
  "Reliable technical support",
];
export const tech =
  "Flutter|Android|iOS|Kotlin Multiplatform|React Native|React|Next.js|Node.js|TypeScript|PostgreSQL|Firebase|Cloudflare|DigitalOcean".split(
    "|",
  );
export const pages = [
  ...nav,
  ...legal,
  ...products.map((p) => ["products/" + p.id, p.name]),
];
