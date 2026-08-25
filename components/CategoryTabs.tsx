"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import { FULL_MENU, type MenuCategory } from "@/lib/menu-data";

const TABS: MenuCategory[] = ["MATCHA", "COFFEE", "DESSERT"];

export default function CategoryTabs() {
  const [active, setActive] = useState<MenuCategory>("MATCHA");

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-matcha-deep py-20 md:py-28"
    >
      {/* subtle texture glows */}
      <div className="parallax-slow pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-matcha/20 blur-3xl" data-speed="0.12" aria-hidden />
      <div className="parallax-slow pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-matcha/10 blur-3xl" data-speed="-0.08" aria-hidden />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha-light">
            FULL MENU
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl">
            Browse Everything
          </h2>
          <p className="mt-4 text-cream/60">
            Matcha, coffee and desserts — all prepared fresh.
          </p>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={100}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mx-auto mt-10 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-full border border-cream/15 bg-white/5 p-1.5 backdrop-blur"
          >
            {TABS.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={active === t}
                onClick={() => setActive(t)}
                className={`rounded-full px-6 py-2.5 font-heading text-sm font-semibold tracking-wide transition-all duration-300 ${
                  active === t
                    ? "bg-matcha text-white shadow-lift"
                    : "text-cream/60 hover:bg-white/10 hover:text-cream"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FULL_MENU[active].map((item, i) => (
            <FadeIn key={item.name} delay={i * 50}>
              <div className="group flex items-center justify-between gap-4 rounded-2xl border border-cream/10 bg-white/[0.06] px-6 py-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-matcha/50 hover:bg-white/10">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-matcha/15 text-matcha-light transition-colors group-hover:bg-matcha group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                      <path d="M12 2c-3 4-7 6.5-7 11a7 7 0 0 0 14 0c0-4.5-4-7-7-11Zm0 16.5a5.5 5.5 0 0 1-5.5-5.5c0-.4 0-.8.1-1.2 1.6 1 3.6.4 4.9-1.2 1 1.7 2.9 2.6 4.7 2.2.5.8.8 1.7.8 2.7a5.5 5.5 0 0 1-5 3Z" />
                    </svg>
                  </span>
                  <h3 className="font-heading text-base font-semibold text-cream">
                    {item.name}
                  </h3>
                </div>
                <span className="whitespace-nowrap rounded-full bg-matcha/20 px-3.5 py-1.5 font-heading text-sm font-bold text-matcha-light transition-colors group-hover:bg-matcha group-hover:text-white">
                  {item.price}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={150}>
          <p className="mt-10 text-center text-sm text-cream/40">
            Prices shown in Malaysian Ringgit (RM). Sweetness level adjustable
            for all drinks.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
