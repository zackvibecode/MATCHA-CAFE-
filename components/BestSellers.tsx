import FadeIn from "./FadeIn";
import { BEST_SELLERS } from "@/lib/menu-data";

/** Elegant placeholder visual for a drink — swap <div> for <Image> when photos are ready. */
function DrinkVisual({ id, name }: { id: string; name: string }) {
  const hues: Record<string, string> = {
    "classic-latte": "from-[#a8c48a] to-[#e4ecd6]",
    "strawberry-latte": "from-[#e9a8b8] to-[#f7e3e8]",
    "matcha-cloud": "from-[#b9cf9d] to-[#f1f5e8]",
    "dirty-matcha": "from-[#8a9a6b] to-[#d4c9a8]",
    "coconut-matcha": "from-[#cfe0b8] to-[#f7f4ec]",
    "yuzu-sparkling": "from-[#d9e39a] to-[#f4f7dd]",
  };
  return (
    <div
      role="img"
      aria-label={`${name} photo placeholder`}
      className={`relative flex h-48 items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${
        hues[id] ?? "from-matcha-light to-cream"
      }`}
    >
      {/* minimalist cup silhouette */}
      <div className="mb-5 h-32 w-20 rounded-b-3xl rounded-t-md border-2 border-matcha-dark/10 bg-white/50 backdrop-blur-[2px]" />
      <span className="absolute right-3 top-3 rounded-full bg-white/70 px-3 py-1 text-[10px] font-semibold tracking-wider text-matcha-dark/70">
        PHOTO
      </span>
    </div>
  );
}

export default function BestSellers() {
  return (
    <section id="best-sellers" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha">
            BEST SELLERS
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-matcha-deep sm:text-4xl">
            Our Matcha Favourites
          </h2>
          <p className="mt-4 text-ink/65">
            A few drinks our customers keep coming back for.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {BEST_SELLERS.map((item, i) => (
            <FadeIn key={item.id} delay={i * 70}>
              <article className="group h-full rounded-3xl border border-matcha/10 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative">
                  <DrinkVisual id={item.id} name={item.name} />
                  {item.tag && (
                    <span className="absolute -top-2.5 left-4 rounded-full bg-matcha-dark px-3 py-1 font-heading text-[10px] font-bold tracking-wider text-cream shadow-soft">
                      {item.tag.toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-3 px-2 pb-2 pt-5">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-matcha-deep transition-colors group-hover:text-matcha">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                      {item.desc}
                    </p>
                  </div>
                  <span className="whitespace-nowrap rounded-full bg-matcha-pale px-3 py-1.5 font-heading text-sm font-bold text-matcha-dark">
                    {item.price}
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
