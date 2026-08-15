"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";
import { scrollToId, TREATMENTS_ID } from "@/lib/nav";
import { site } from "@/lib/site";

const disciplines = [
  "Skin Rejuvenation",
  "Laser",
  "Injectables",
  "PRP",
  "IV Therapy",
  "RMT",
];

export default function MedSpaFeature() {
  return (
    <section
      id="medspa"
      className="glow-dark relative overflow-hidden bg-ink text-ivory"
    >
      {/* Faint warm starfield, kept far below the type. */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(221,199,155,0.5)_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="shell relative py-24 sm:py-28 lg:py-36">
        <div className="glass-dark rounded-[var(--radius-frame)] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
            {/* Circular portrait with a gold arc — the Parian treatment. */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <div
                  aria-hidden
                  className="arc-gold absolute -inset-4 rounded-full sm:-inset-5"
                />
                <div
                  aria-hidden
                  className="absolute -inset-4 rounded-full shadow-[0_0_70px_-10px_rgba(194,164,115,0.45)] sm:-inset-5"
                />
                <div className="absolute inset-0 overflow-hidden rounded-full ring-1 ring-ink/40">
                  <Image
                    src="/images/sections/medspa-feature.jpg"
                    alt="A practitioner performing a slow, precise facial treatment on a client in a dimly lit treatment room"
                    fill
                    sizes="(min-width: 1024px) 34vw, 90vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_125%,rgba(23,23,21,0.55),transparent_58%)]"
                  />
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={120}>
                <Eyebrow tone="light">Beyond the Salon</Eyebrow>

                <h2 className="mt-8 font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.04] font-light text-ivory">
                  Advanced care.
                  <br />
                  <span className="text-gold italic">Elevated experience.</span>
                </h2>

                <p className="mt-8 max-w-lg text-base leading-[1.85] text-ivory/72 sm:text-lg">
                  From skin rejuvenation and laser to medical aesthetics and
                  restorative wellness, Lioréa brings specialized care together
                  in one refined destination — with the same consultation-led
                  approach behind every treatment.
                </p>

                <ul className="mt-12 flex flex-wrap gap-2.5">
                  {disciplines.map((item) => (
                    <li
                      key={item}
                      className="label rounded-full border border-champagne-pale/25 bg-ivory/[0.04] px-4 py-2.5 text-ivory/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToId(TREATMENTS_ID)}
                    className="btn-gold label group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-4"
                  >
                    Discover Treatments
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </button>
                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label inline-flex items-center justify-center rounded-full border border-ivory/30 px-8 py-4 text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory/10"
                  >
                    Book Now
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
