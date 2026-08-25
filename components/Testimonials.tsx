import FadeIn from "./FadeIn";
import { TESTIMONIALS } from "@/lib/menu-data";

export default function Testimonials() {
  return (
    <section className="bg-beige/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha">
            REVIEWS
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-matcha-deep sm:text-4xl">
            What Our Customers Say
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={t.name} delay={i * 90} variant={i === 1 ? "up" : i === 0 ? "left" : "right"}>
              <blockquote className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="flex gap-1 text-matcha" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
                      <path d="M10 1.5 12.6 7l6 .9-4.3 4.2 1 6L10 15.4 4.7 18l1-6L1.4 8l6-.9L10 1.5Z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-5 flex-1 leading-relaxed text-ink/75">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-matcha-pale font-heading text-sm font-bold text-matcha-dark">
                    {t.name[0]}
                  </span>
                  <cite className="font-heading text-sm font-semibold not-italic text-matcha-deep">
                    — {t.name}
                  </cite>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
