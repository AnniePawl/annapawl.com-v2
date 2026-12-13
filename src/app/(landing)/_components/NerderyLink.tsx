"use client";

import { useLenis } from "../../../components/layout/SmoothScroll/SmoothScrollProvider";

// "General nerdery ↓" link scrolls down to menu.
// Uses Lenis when it's running so the two scrollers don't fight, and
// falls back to native scrolling (instant with reduced motion) when not.
export function NerderyLink({ variant }: { variant: "desktop" | "mobile" }) {
  const lenis = useLenis();

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const menu = document.getElementById("landing-index");
    if (!menu) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(menu);
    } else {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      menu.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    const heading = menu.querySelector<HTMLElement>("h2");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }

  return (
    <a href="#landing-index" className={`landing-cta landing-cta-${variant} focus-ring`} onClick={handleClick}>
      <span className="landing-cta-label">
        General nerdery
        <span className="landing-cta-arrow" aria-hidden="true">↓</span>
      </span>
    </a>
  );
}
