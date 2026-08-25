import Image from "next/image";
import FadeIn from "./FadeIn";
import { GALLERY } from "@/lib/menu-data";

export default function Gallery() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold tracking-[0.25em] text-matcha">
            GALLERY
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-matcha-deep sm:text-4xl">
            Moments At MORI
          </h2>
          <p className="mt-4 text-ink/65">
            Follow us on Instagram{" "}
            <span className="font-semibold text-matcha-dark">@morimatcha</span>
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
          {GALLERY.map((g, i) => (
            <FadeIn key={g.label} delay={i * 60} variant="tilt">
              <figure className="group relative aspect-square overflow-hidden rounded-2xl shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <Image
                  src={g.img}
                  alt={g.label}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-matcha-deep/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                  <span className="font-heading text-sm font-bold text-white drop-shadow-md">
                    {g.label}
                  </span>
                  <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-matcha-dark">
                    {g.cat.toUpperCase()}
                  </span>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
