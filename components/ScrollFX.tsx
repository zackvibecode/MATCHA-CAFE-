"use client";

import { useEffect } from "react";

/**
 * ScrollFX — global scroll enhancements:
 * 1. Progress bar nipis atas page (matcha green)
 * 2. Parallax ringan untuk elemen dengan class .parallax-slow (data-speed="0.15")
 */
export default function ScrollFX() {
  useEffect(() => {
    // ── progress bar ──
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${pct}%`;

      // ── parallax ──
      document
        .querySelectorAll<HTMLElement>(".parallax-slow")
        .forEach((el) => {
          const speed = parseFloat(el.dataset.speed ?? "0.12");
          const rect = el.getBoundingClientRect();
          const center = rect.top + rect.height / 2 - window.innerHeight / 2;
          el.style.transform = `translateY(${(-center * speed).toFixed(1)}px)`;
        });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      bar.remove();
    };
  }, []);

  return null;
}
