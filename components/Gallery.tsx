import FadeIn from "./FadeIn";
import { GALLERY } from "@/lib/menu-data";

const GRADIENTS = [
  "from-[#a8c48a] to-[#e4ecd6]",
  "from-[#e9a8b8] to-[#f7e3e8]",
  "from-[#cfe0b8] to-[#f7f4ec]",
  "from-[#263a29] to-[#7a9a5b]",
  "from-[#9db87f] to-[#d4c9a8]",
  "from-[#e8ddc8] to-[#f6f1e7]",
];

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
            <FadeIn key={g.label} delay={i * 60}>
              <figure
                className={`group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${
                  GRADIENTS[i % GRADIENTS.length]
                } shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift`}
              >
                {/* placeholder sheen */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 rounded-full bg-white/70 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-matcha-dark/70 opacity-0 transition-opacity duration-500 group-hover:opacity-0">
                  PHOTO
                </span>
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
