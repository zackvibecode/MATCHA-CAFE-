import FadeIn from "./FadeIn";

export default function AboutSection() {
  return (
    <section id="about" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Visual — matcha preparation placeholder */}
        <FadeIn className="order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-full w-full rounded-3xl border-2 border-matcha/20" aria-hidden />
            <div
              role="img"
              aria-label="Matcha preparation visual placeholder"
              className="relative flex h-[26rem] flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl bg-gradient-to-br from-matcha-pale via-cream to-beige shadow-soft"
            >
              {/* stylised whisk + bowl */}
              <svg viewBox="0 0 120 120" className="h-36 w-36 text-matcha/70" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden>
                <path d="M30 78h60l-6 26H36z" strokeLinejoin="round" />
                <ellipse cx="60" cy="78" rx="30" ry="8" />
                <path d="M60 70V30M60 30l-24 34M60 30l24 34M60 38l-17 26M60 38l17 26" strokeLinecap="round" />
              </svg>
              <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha-dark/60">
                WHISKED WITH CARE
              </p>
              <span className="absolute right-3 top-3 rounded-full bg-white/70 px-3 py-1 text-[10px] font-semibold tracking-wider text-matcha-dark/70">
                PHOTO
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <FadeIn>
            <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha">
              OUR STORY
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-matcha-deep sm:text-4xl">
              Matcha Made With Intention
            </h2>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-6 space-y-5 leading-relaxed text-ink/70">
              <p>
                At MORI MATCHA, we believe good drinks should be simple,
                balanced and made with quality ingredients.
              </p>
              <p>
                Our matcha is carefully prepared for a smooth flavour with just
                the right amount of sweetness.
              </p>
              <p>
                Whether you&apos;re stopping by for your morning drink or
                spending the afternoon with friends, MORI MATCHA is made for
                slow moments.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={180}>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Simple", "Balanced", "Quality"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-matcha/25 bg-white/70 px-4 py-1.5 font-heading text-xs font-semibold tracking-wider text-matcha-dark"
                >
                  {chip.toUpperCase()}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
