import Image from "next/image";
import FadeIn from "./FadeIn";

export default function AboutSection() {
  return (
    <section id="about" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Visual — matcha preparation placeholder */}
        <FadeIn variant="left" className="order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-full w-full rounded-3xl border-2 border-matcha/20" aria-hidden />
            <div className="relative h-[26rem] overflow-hidden rounded-3xl shadow-soft">
              <Image
                src="/images/matcha-whisk.jpg"
                alt="Matcha preparation — whisking premium matcha"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-matcha-deep/70 px-5 py-2 font-heading text-xs font-bold tracking-[0.25em] text-cream backdrop-blur">
                WHISKED WITH CARE
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <FadeIn variant="right">
            <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha">
              OUR STORY
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-matcha-deep sm:text-4xl">
              Matcha Made With Intention
            </h2>
          </FadeIn>
          <FadeIn delay={100} variant="right">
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
          <FadeIn delay={180} variant="blur">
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
