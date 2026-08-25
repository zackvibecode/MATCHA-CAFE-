import FadeIn from "./FadeIn";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=MORI+MATCHA+Kuala+Lumpur";
const WA_URL = "https://wa.me/60125001601";

export default function Location() {
  return (
    <section id="location" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Info */}
        <div>
          <FadeIn variant="left">
            <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha">
              FIND US
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-matcha-deep sm:text-4xl">
              Come Say Hi
            </h2>
          </FadeIn>

          <FadeIn delay={90}>
            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-matcha-pale text-matcha-dark">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-matcha-deep">
                    MORI MATCHA
                  </h3>
                  <p className="mt-0.5 text-sm text-ink/65">
                    Kuala Lumpur, Malaysia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-matcha-pale text-matcha-dark">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 10.4-4.2 2.4-.8-1.3L11 11.6V6h2Z" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-matcha-deep">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm text-ink/65">
                    Monday – Thursday
                    <br />
                    <span className="font-semibold text-ink/80">
                      10:00 AM – 10:00 PM
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-ink/65">
                    Friday – Sunday
                    <br />
                    <span className="font-semibold text-ink/80">
                      10:00 AM – 11:00 PM
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={160}>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-matcha-dark px-7 py-3.5 font-heading text-sm font-semibold text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-matcha hover:shadow-lift"
              >
                Get Directions
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border-2 border-matcha-dark/15 bg-white px-7 py-3.5 font-heading text-sm font-semibold text-matcha-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366] hover:text-[#1da851] hover:shadow-soft"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden>
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.1-4.7-4-4.9-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.8 1.7.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.4Z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Map placeholder */}
        <FadeIn delay={120} variant="right">
          <div
            role="img"
            aria-label="Map to MORI MATCHA placeholder"
            className="relative flex h-80 items-center justify-center overflow-hidden rounded-3xl border border-matcha/10 bg-matcha-pale shadow-soft md:h-96"
          >
            <div className="absolute inset-0 opacity-40" aria-hidden>
              <div className="absolute left-1/4 top-0 h-full w-px -translate-x-1/2 rotate-[14deg] bg-matcha-dark/15" />
              <div className="absolute left-0 top-1/3 h-px w-full -translate-y-1/2 rotate-[8deg] bg-matcha-dark/15" />
              <div className="absolute right-1/4 top-0 h-full w-px translate-x-1/2 -rotate-[10deg] bg-matcha-dark/15" />
              <div className="absolute bottom-1/4 left-0 h-px w-full bg-matcha-dark/10" />
            </div>
            <div className="relative flex flex-col items-center gap-3">
              <span className="grid h-14 w-14 animate-bounce place-items-center rounded-full bg-matcha text-white shadow-lift">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
              </span>
              <p className="font-heading text-xs font-bold tracking-[0.2em] text-matcha-dark/60">
                MAP PLACEHOLDER
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
