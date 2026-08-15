"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { openCategory, scrollToId } from "@/lib/nav";
import { serviceCategories } from "@/lib/services";
import { categoryIcons } from "@/lib/icons";
import { site } from "@/lib/site";

/** The MedSpa-forward trio that fronts the page. */
const featured = ["skin-facials", "medical-aesthetics", "laser-hair-removal"];

export default function Hero() {
  const cards = featured
    .map((slug) => serviceCategories.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    // The section ground is ivory so the frosted cards below straddle the
    // image cleanly instead of landing on a flat dark band.
    <section id="top" className="relative bg-ivory">
      <div className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink">
        <Image
          src="/images/hero/hero-facial-treatment.jpg"
          alt="An esthetician performing a contouring facial treatment on a client resting in a warm, softly lit treatment room"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[38%_50%] md:object-center"
        />

        {/* Warm editorial scrim, weighted to the lower-left so the type stays legible. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/94 via-ink/45 to-ink/25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/10 to-transparent"
        />
        {/* Champagne bloom, echoing the reference's warm bokeh. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(38rem_26rem_at_18%_82%,rgba(159,127,70,0.3),transparent_65%)]"
        />

        {/* Dissolves the image into the ivory ground so the hero and the
            section beneath it meet without a seam. Kept shorter than the
            content's bottom padding so it never washes over the type. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-ivory/50 to-ivory sm:h-44 lg:h-56"
        />

        <div className="shell relative w-full pt-32 pb-44 sm:pb-48 lg:pb-60">
          <div className="max-w-4xl">
            <p className="label flex items-center gap-3 text-champagne-pale">
              <span aria-hidden className="h-px w-10 bg-champagne-pale/60" />
              Lioréa Lounge · Brampton
            </p>

            <h1 className="mt-7 font-display text-[clamp(2.9rem,8.4vw,7rem)] leading-[0.96] font-light tracking-[-0.02em] text-ivory">
              <span className="text-gold">Beauty, wellness</span>
              <br />
              &amp; aesthetics
              <br />
              <span className="italic text-ivory/90">refined.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
              A full-service MedSpa and salon bringing advanced aesthetics,
              skin, laser, hair and restorative care together under one roof.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold label inline-flex items-center justify-center gap-2 rounded-full px-9 py-4.5"
              >
                Book Your Experience
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => scrollToId("services")}
                className="label inline-flex cursor-pointer items-center justify-center rounded-full border border-ivory/40 px-9 py-4.5 text-ivory backdrop-blur-sm transition-colors duration-500 hover:border-ivory hover:bg-ivory/10"
              >
                Explore Services
              </button>
            </div>

            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ivory/70">
              <span className="whitespace-nowrap">Mayfield Road, Brampton</span>
              <span
                aria-hidden
                className="hidden text-champagne-pale/60 sm:inline"
              >
                ·
              </span>
              <span className="whitespace-nowrap">Open 7 days, 10am – 8pm</span>
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Frosted category cards straddling the fold ---------- */}
      <div className="shell relative z-10 -mt-32 sm:-mt-36 lg:-mt-40">
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {cards.map((category, i) => {
            const Icon = categoryIcons[category.slug];
            return (
              <li key={category.slug}>
                <button
                  type="button"
                  onClick={() => openCategory(category.slug)}
                  style={{ transitionDelay: `${i * 60}ms` }}
                  className="glass group h-full w-full cursor-pointer rounded-[var(--radius-card)] p-6 text-left transition-transform duration-700 ease-liorea hover:-translate-y-1.5 sm:p-7"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1}
                    className="h-8 w-8 text-champagne"
                  />
                  <h2 className="mt-6 font-display text-2xl leading-tight font-light text-ink">
                    {category.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {category.descriptor}
                  </p>
                  <span className="label mt-6 inline-flex items-center gap-2 text-champagne">
                    <span className="link-underline">Learn More</span>
                    <ArrowRight
                      aria-hidden
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Soft fade into the next section — eliminates the hard edge.
          Must resolve to the same value Intro opens with (ivory): ending on a
          blush tint here reintroduced a visible step at the section join. */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 h-32 bg-gradient-to-b from-transparent to-ivory sm:h-40"
      />
    </section>
  );
}
