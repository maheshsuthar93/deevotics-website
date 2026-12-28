import Tracking from "../components/Tracking";
import localFont from "next/font/local";
import "./style.css";
import Header, { Logo } from "../components/Header";
import { site, links, nav, legal, products, services } from "../data";

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  variable: "--font-heading",
  display: "swap",
});
const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

export const metadata = { icons: { icon: "/brand/favicon.ico" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <Logo />
                <p>Custom software and SaaS products for growing businesses.</p>
                <a href={"mailto:" + site.email}>{site.email}</a>
                {Object.entries(links)
                  .filter(([name, url]) =>
                    name === "WhatsApp"
                      ? /^https:\/\/wa\.me\/[1-9]\d{6,14}$/.test(url)
                      : url.startsWith("https://") && URL.canParse(url),
                  )
                  .map(([name, url]) => (
                    <a
                      key={name}
                      target={name === "WhatsApp" ? "_blank" : undefined}
                      rel={
                        name === "WhatsApp" ? "noopener noreferrer" : undefined
                      }
                      href={url}
                      data-event={
                        name === "WhatsApp" ? "whatsapp_click" : undefined
                      }
                    >
                      {name}
                    </a>
                  ))}
              </div>
              <div>
                <strong>Quick links</strong>
                {[...nav, ...legal].map(([s, n]) => (
                  <a key={n} href={s ? "/" + s + "/" : "/"}>
                    {n}
                  </a>
                ))}
              </div>
              <div>
                <strong>Products</strong>
                {products.map((p) => (
                  <a key={p.id} href={"/products/" + p.id + "/"}>
                    {p.name} {p.status}
                  </a>
                ))}
              </div>
              <div>
                <strong>Services</strong>
                {services.map(([, n], i) => (
                  <a key={n} href={"/services/#service-" + i}>
                    {n}
                  </a>
                ))}
              </div>
            </div>
            <Tracking />
            <hr className="my-7 border-slate-200" />© {new Date().getFullYear()}{" "}
            {site.name}. {site.tagline}
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": site.url + "/#organization",
              name: site.name,
              email: site.email,
              url: site.url,
              slogan: site.tagline,
              logo: site.url + "/brand/company-app-icon.png",
            }),
          }}
        />
      </body>
    </html>
  );
}
