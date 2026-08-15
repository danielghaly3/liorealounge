import Image from "next/image";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";
import { galleryItems } from "@/lib/gallery";
import { site } from "@/lib/site";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-blush/50 to-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>The Gallery</Eyebrow>
              <h2 className="mt-7 font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.04] font-light text-ink">
                Inside Lioréa
              </h2>
            </div>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-underline w-fit text-champagne"
            >
              Follow {site.social.instagramHandle}
            </a>
          </div>
        </Reveal>

        {/* Closed mosaic — every cell filled, so the block is flush top and bottom. */}
        <Reveal delay={100}>
          <div className="mt-12 grid auto-rows-[8.5rem] grid-cols-2 gap-3 sm:mt-16 sm:auto-rows-[11rem] sm:gap-4 lg:auto-rows-[14rem] lg:grid-cols-4 lg:gap-5 xl:auto-rows-[16rem]">
            {galleryItems.map((item) => (
              <figure
                key={item.src}
                className={`group relative overflow-hidden rounded-[var(--radius-tile)] shadow-[0_30px_70px_-52px_rgba(23,23,21,0.8)] ${item.cell}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 26vw, 50vw"
                  className="object-cover transition-transform duration-[1400ms] ease-liorea group-hover:scale-[1.06]"
                />

                {/* Caption sits inside the tile so the mosaic stays a clean rectangle. */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/85 to-transparent transition-opacity duration-700 group-hover:from-ink/95"
                />
                <figcaption className="label absolute inset-x-0 bottom-0 p-4 text-ivory/90 transition-colors duration-500 group-hover:text-champagne-pale sm:p-5">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
