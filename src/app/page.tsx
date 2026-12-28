import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";
import Image from "next/image";
import { products, intro } from "../data";
import { Services, Expertise, CTA, List, seo } from "../components/Sections";
import Art from "../components/Art";
export const metadata = seo("");
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <small>Software Development & SaaS</small>
            <h1>
              Technology That <span>Evolves</span> With Your Business
            </h1>
            <p>{intro}</p>
            <div className="flex gap-4 flex-wrap">
              <a className="btn" href="#products">
                Explore Our Products <ArrowRight size={18} />
              </a>
              <a className="btn outlineBtn" href="/contact/">
                <MessageSquareText size={18} /> Discuss Your Project
              </a>
            </div>
          </div>
          <Art />
        </div>
      </section>
      <section className="wrap blockSection" id="products">
        <h2 className="center">Our Products</h2>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {products.map((p) => (
            <article key={p.id} style={{ borderTop: "3px solid " + p.color }}>
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <Image
                  className="w-3/4 max-w-[330px]"
                  src={"/brand/deevotics-" + p.id + "-logo.svg"}
                  width={330}
                  height={57}
                  alt={p.name}
                />
                {p.status && <b>{p.status}</b>}
              </div>
              <h3 className="mt-5">{p.tag}</h3>
              <p>{p.desc}</p>
              {p.status && <strong>Planned features</strong>}
              <List items={p.features} />
              <div className="mt-auto flex gap-4 flex-wrap items-center">
                <a href={"/products/" + p.id + "/"}>
                  Explore {p.name} <ArrowRight size={17} />
                </a>
                {p.id === "one" && (
                  <Link
                    data-event="request_demo_click"
                    className="btn"
                    href="/contact/?demo=one"
                  >
                    Request a Demo
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="wrap blockSection">
          <h2 className="center">Our Services</h2>
          <Services />
        </div>
      </section>
      <section className="wrap blockSection">
        <Expertise />
        <h2>Industries and businesses</h2>
        <List
          items={[
            "Manufacturing",
            "Furniture and woodworking",
            "Retail and wholesale",
            "Logistics",
            "Professional services",
            "Education",
            "Small and medium businesses",
          ]}
        />
      </section>
      <CTA />
    </>
  );
}
