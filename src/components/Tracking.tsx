"use client";
import { useEffect } from "react";
export function track(event: string) {
  if (process.env.NEXT_PUBLIC_TRACK_EVENTS === "true")
    window.dispatchEvent(new CustomEvent("deevotics:event", { detail: event }));
}
export default function Tracking() {
  useEffect(() => {
    if (location.pathname === "/products/one/") track("one_view");
    function click(e: MouseEvent) {
      const link = (e.target as Element)?.closest("a");
      if (!link) return;
      if (link.getAttribute("href") === "/contact/?demo=one")
        track("demo_click");
      else if (link.dataset.event) track(link.dataset.event);
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
