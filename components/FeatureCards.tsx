import type { ReactNode } from "react";
import FadeIn from "./FadeIn";
import { FEATURES } from "@/lib/menu-data";

const ICONS: Record<string, ReactNode> = {
  leaf: (
    <path d="M12 2c-3 4-7 6.5-7 11a7 7 0 0 0 14 0c0-4.5-4-7-7-11Zm0 16.5a5.5 5.5 0 0 1-5.5-5.5c0-.4 0-.8.1-1.2 1.6 1 3.6.4 4.9-1.2 1 1.7 2.9 2.6 4.7 2.2.5.8.8 1.7.8 2.7a5.5 5.5 0 0 1-5 3Z" />
  ),
  whisk: (
    <path d="M6 20 18 4m0 0-9 13m9-13L8 16m10-12-11 12m11-12-6 14m6-14L8 17m10-13-8.5 15M18 4 9 19.5M18 4l-6 16m6-16-3.5 16M18 4h-2m2 0v2M6 20l1.5-1M6 20H5m1 0 2 22" strokeLinecap="round" />
  ),
  gauge: (
    <path d="M12 4a9 9 0 0 0-9 9 8.9 8.9 0 0 0 1.7 5.3l1.6-1.2A6.9 6.9 0 0 1 5 13a7 7 0 1 1 12.7 4.1l1.6 1.2A9 9 0 0 0 12 4Zm1 9a1 1 0 0 1-.4.8l-4.3 3.2-1.2-1.6 3.9-2.9A2 2 0 0 1 13 13Z" />
  ),
  cup: (
    <path d="M4 5h13v6a6.5 6.5 0 0 1-13 0V5Zm13 1h2a2.5 2.5 0 0 1 0 5h-2m-11 9h11" strokeLinecap="round" />
  ),
};

export default function FeatureCards() {
  return (
    <section className="bg-beige/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha">
            WHY MORI
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-matcha-deep sm:text-4xl">
            Why Choose Us
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <FadeIn key={f.title} delay={i * 80} variant="scale">
              <div className="group h-full rounded-3xl bg-white p-7 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-matcha-pale text-matcha-dark transition-colors duration-300 group-hover:bg-matcha group-hover:text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="currentColor"
                    stroke="none"
                    aria-hidden
                  >
                    {ICONS[f.icon]}
                  </svg>
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-matcha-deep">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                  {f.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
