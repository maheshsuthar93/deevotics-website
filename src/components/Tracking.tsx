"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { consent, measurementId, preference, track, visit } from "../analytics";

function click(e: MouseEvent) {
  const link = e.target instanceof Element && e.target.closest("a");
  if (!link) return;
  const location = link.closest("footer")
    ? "footer"
    : link.closest("header")
      ? "header"
      : "main";
  const event = link.dataset.event;
  switch (event) {
    case "request_demo_click":
      track(event, location);
      break;
    case "customer_login_click":
    case "whatsapp_click":
    case "brochure_download":
    case "video_click":
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        link.target ||
        link.hasAttribute("download")
      ) {
        track(event, location);
        return;
      }
      // Let the tag dispatch before leaving, even when it is still loading.
      // A blocked tag must never prevent navigation.
      e.preventDefault();
      let done = false;
      const navigate = () => {
        if (done) return;
        done = true;
        window.location.assign(link.href);
      };
      window.setTimeout(navigate, 500);
      track(event, location, navigate);
  }
}
function saved() {
  try {
    const value = localStorage.getItem(preference);
    return value === "yes" || value === "no" ? value : null;
  } catch {
    return null;
  }
}
export default function Tracking() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    if (!measurementId) return;
    function sync() {
      const value = saved();
      consent(value === "yes");
      setChoice(value);
      setReady(true);
    }
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
  useEffect(() => {
    if (choice !== "yes") return;
    visit();
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [choice, pathname]);
  if (!measurementId || !ready) return null;
  function choose(value: string) {
    try {
      localStorage.setItem(preference, value);
    } catch {
      /* Current page only */
    }
    consent(value === "yes");
    setChoice(value);
    setEditing(false);
    if (choice === "yes" && value === "no") window.location.reload();
  }
  return (
    <>
      {choice === "yes" && (
        <Script
          strategy="afterInteractive"
          referrerPolicy="no-referrer"
          src={"https://www.googletagmanager.com/gtag/js?id=" + measurementId}
        />
      )}
      {!choice || editing ? (
        <section
          aria-label="Analytics preferences"
          className="analytics-choice"
        >
          <p>
            Allow Google Analytics cookies to measure visits and inquiries? See
            our <a href="/privacy/">Privacy Policy</a>.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="btn outlineBtn" onClick={() => choose("yes")}>
              Allow analytics
            </button>
            <button className="btn outlineBtn" onClick={() => choose("no")}>
              Decline analytics
            </button>
          </div>
        </section>
      ) : (
        <button className="underline" onClick={() => setEditing(true)}>
          Analytics preferences ({choice === "yes" ? "on" : "off"})
        </button>
      )}
    </>
  );
}
