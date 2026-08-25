import Image from "next/image";
import FadeIn from "./FadeIn";
import { BEST_SELLERS } from "@/lib/menu-data";

export default function BestSellers() {
  return (
    <section id="best-sellers" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn variant="scale" className="mx-auto max-w-2xl text-center">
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
            <FadeIn key={item.id} delay={i * 70} variant="tilt">
              <article className="group h-full rounded-3xl border border-matcha/10 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative">
                  <div className="relative h-48 overflow-hidden rounded-2xl">
                    <Image
                      src={item.img ?? "/images/matcha-latte.jpg"}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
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
