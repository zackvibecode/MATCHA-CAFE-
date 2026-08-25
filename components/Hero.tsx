import Image from "next/image";
import FadeIn from "./FadeIn";

/** Hero visual — real matcha photo in premium rounded frame with floating leaves. */
function HeroCup() {
  const leaves = [
    { cls: "left-[-3rem] top-6", size: 38, anim: "floaty 7s ease-in-out infinite" },
    { cls: "right-[-2.5rem] top-28", size: 26, anim: "floaty 9s ease-in-out infinite" },
    { cls: "bottom-10 left-[-2rem]", size: 30, anim: "floaty 11s ease-in-out infinite" },
    { cls: "bottom-24 right-[-3rem]", size: 22, anim: "floaty 8s ease-in-out infinite" },
  ];
  return (
    <div className="relative mx-auto w-64 sm:w-72 md:w-80" aria-hidden={true}>
      {/* soft glow behind */}
      <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-matcha/25 blur-3xl" />

      {/* photo card */}
      <div className="relative h-[22rem] overflow-hidden rounded-[2.5rem] border-[3px] border-white/60 shadow-lift sm:h-[26rem]">
        <Image
          src="/images/hero-matcha.jpg"
          alt="Iced matcha latte — MORI MATCHA signature"
          fill
          priority
          sizes="(max-width: 768px) 80vw, 40vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matcha-deep/20 to-transparent" />
      </div>

      {/* floating leaves around */}
      {leaves.map((lf, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          width={lf.size}
          height={lf.size}
          fill="currentColor"
          className={`pointer-events-none absolute text-matcha/25 ${lf.cls}`}
          style={{ animation: lf.anim }}
        >
          <path d="M12 2c-3 4-7 6.5-7 11a7 7 0 0 0 14 0c0-4.5-4-7-7-11Zm0 16.5a5.5 5.5 0 0 1-5.5-5.5c0-.4 0-.8.1-1.2 1.6 1 3.6.4 4.9-1.2 1 1.7 2.9 2.6 4.7 2.2.5.8.8 1.7.8 2.7a5.5 5.5 0 0 1-5 3Z" />
        </svg>
      ))}
    </div>
  );
}

const TRUST = [
  { label: "Premium Matcha", icon: "🌿" },
  { label: "Freshly Made", icon: "⚡" },
  { label: "Less Sweet Options", icon: "🫧" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-matcha-pale/60 to-cream pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* ambient bg shapes */}
      <div className="parallax-slow pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-matcha/10 blur-3xl" data-speed="0.15" aria-hidden={true} />
      <div className="parallax-slow pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-beige/70 blur-3xl" data-speed="-0.1" aria-hidden={true} />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <FadeIn>
            <p className="mb-4 inline-block rounded-full border border-matcha/30 bg-white/60 px-4 py-1.5 font-heading text-xs font-semibold tracking-[0.2em] text-matcha-dark">
              JAPANESE-INSPIRED MATCHA CAFE
            </p>
          </FadeIn>

          <FadeIn delay={80}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-matcha-deep sm:text-5xl md:text-6xl">
              Slow Down.
              <br />
              <span className="text-matcha">Sip Matcha.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={160}>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg lg:mx-0">
              Premium Japanese-inspired matcha drinks, handcrafted fresh every
              day.
            </p>
          </FadeIn>

          <FadeIn delay={240}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#menu"
                className="rounded-full bg-matcha-dark px-7 py-3.5 font-heading text-sm font-semibold text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-matcha hover:shadow-lift"
              >
                Explore Menu
              </a>
              <a
                href="#location"
                className="rounded-full border-2 border-matcha-dark/15 bg-white/70 px-7 py-3.5 font-heading text-sm font-semibold text-matcha-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-matcha hover:text-matcha-dark hover:shadow-soft"
              >
                Visit Our Cafe
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={320}>
            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start">
              {TRUST.map((t) => (
                <li
                  key={t.label}
                  className="flex items-center gap-2 text-sm font-medium text-ink/70"
                >
                  <span aria-hidden={true}>{t.icon}</span>✓ {t.label}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        {/* Visual */}
        <FadeIn delay={200} className="flex justify-center">
          <HeroCup />
        </FadeIn>
      </div>
    </section>
  );
}
