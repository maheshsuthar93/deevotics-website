"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import { nav, products } from "../data";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
export function Logo() {
  return (
    <a href="/">
      <Image
        src="/brand/company-horizontal-light.svg"
        alt="Deevotics Technologies"
        width={200}
        height={55}
      />
    </a>
  );
}
export default function Header() {
  const path = usePathname();
  const [open, set] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const links = nav.map(([slug, label]) => (
    <a
      key={label}
      href={slug ? "/" + slug + "/" : "/"}
      aria-current={
        path === "/" + slug + (slug ? "/" : "") ? "page" : undefined
      }
    >
      {label}
    </a>
  ));
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (menu.current?.open) {
            menu.current.open = false;
            menu.current.querySelector("summary")?.focus();
          } else {
            set(false);
            button.current?.focus();
          }
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Logo />
        <button
          ref={button}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="toggle"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "opened" : ""}>
          {links.slice(0, 3)}
          <details
            ref={menu}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                e.currentTarget.open = false;
            }}
          >
            <summary>
              Products <ChevronDown size={15} />
            </summary>
            <div>
              {products.map((p) => (
                <a key={p.id} href={"/products/" + p.id + "/"}>
                  <Image
                    alt=""
                    src={"/brand/deevotics-" + p.id + "-icon.png"}
                    width={26}
                    height={26}
                  />
                  {p.name}
                </a>
              ))}
            </div>
          </details>
          {links[3]}
        </nav>
        <a className="btn" href="/contact/">
          Get in Touch <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
