"use client";
import { products, site } from "../data";
import { useEffect, useRef } from "react";
export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("demo");
    const product = products.find((p) => p.id === (id === "quote" ? "one" : id));
    if (product && form.current) {
      form.current.querySelectorAll("select")[0].value = "Product Demo";
      form.current.querySelectorAll("select")[1].value = product.name;
    }
  }, []);
  return (
    <>
      <p>
        Email <a href={"mailto:" + site.email}>{site.email}</a> directly or
        prepare a draft below. Send it from your email app to complete your
        inquiry.
      </p>
      <form
        ref={form}
        className="grid gap-5 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const body = Array.from(
            data,
            ([key, value]) => key + ": " + value,
          ).join("\r\n");
          location.href =
            "mailto:" +
            site.email +
            "?subject=" +
            encodeURIComponent(
              String(data.get("Inquiry")) + " " + data.get("Product"),
            ) +
            "&body=" +
            encodeURIComponent(body);
        }}
      >
        <label>
          Full name *
          <input required pattern=".*\S.*" name="Name" autoComplete="name" />
        </label>
        <label>
          Company name
          <input name="Company" autoComplete="organization" />
        </label>
        <label>
          Email *
          <input type="email" required name="Email" autoComplete="email" />
        </label>
        <label>
          Phone number
          <input
            type="tel"
            name="Phone"
            autoComplete="tel"
            pattern="[+0-9 \(\)\-]{7,25}"
          />
        </label>
        <label>
          Inquiry type
          <select
            name="Inquiry"

            defaultValue="General Inquiry"
          >
            {[
              "Software Development",
              "Product Demo",
              "Product Inquiry",
              "Technical Support",
              "Partnership",
              "General Inquiry",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Product
          <select name="Product">
            <option value="">Select if applicable</option>
            {products.map((p) => (
              <option key={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          Message *
          <textarea
            name="Message"
            required
            maxLength={1000}
            rows={5}
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Please enter a message.",
              )
            }
          />
        </label>
        <button className="btn">Open email draft</button>
      </form>
    </>
  );
}
