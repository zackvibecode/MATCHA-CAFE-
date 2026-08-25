import FadeIn from "./FadeIn";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-matcha-deep py-24 md:py-32">
      {/* ambience */}
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-matcha/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-matcha/15 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <FadeIn variant="blur">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-5xl">
            Your Matcha Break
            <br />
            <span className="text-matcha-light">Starts Here.</span>
          </h2>
        </FadeIn>
        <FadeIn delay={100}>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-cream/65">
            Come enjoy freshly prepared matcha, desserts and good coffee.
          </p>
        </FadeIn>
        <FadeIn delay={180}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#menu"
              className="rounded-full bg-matcha px-8 py-4 font-heading text-sm font-semibold text-white shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-matcha-light"
            >
              View Menu
            </a>
            <a
              href="#location"
              className="rounded-full border-2 border-cream/20 bg-white/5 px-8 py-4 font-heading text-sm font-semibold text-cream backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-cream/50 hover:bg-white/10"
            >
              Visit MORI MATCHA
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
