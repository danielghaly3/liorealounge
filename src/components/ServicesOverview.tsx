"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";
import { serviceCategories } from "@/lib/services";
import { categoryIcons } from "@/lib/icons";
import { openCategory } from "@/lib/nav";

/**
 * Services are presented as an expanding panel row rather than another card
 * grid: five full-height image panels, one open at a time.
 *
 * The open panel follows pointer *and* keyboard focus, so tabbing through the
 * row reveals each category in turn. Below `lg` the same data renders as
 * stacked cards, since a hover-driven row makes no sense on touch.
 */
export default function ServicesOverview() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-blush/70 via-ivory to-ivory pt-24 pb-24 sm:pt-28 sm:pb-32 lg:pb-40"
    >
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Our Services</Eyebrow>
              <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.06] font-light text-ink">
                Five disciplines, one
                <span className="text-gold italic"> standard of care.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted md:text-right">
              Open a category to preview it, then explore its treatments in
              detail.
            </p>
          </div>
        </Reveal>

        {/* ---------- Desktop: expanding panel row ---------- */}
        <Reveal delay={120}>
          <div className="mt-14 hidden gap-2 lg:flex lg:h-[34rem] xl:h-[38rem]">
            {serviceCategories.map((category, i) => {
              const isActive = i === active;
              const Icon = categoryIcons[category.slug];
              return (
                <button
                  key={category.slug}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => openCategory(category.slug)}
                  aria-label={`${category.name} — explore treatments`}
                  style={{ flexGrow: isActive ? 3.6 : 0.85 }}
                  className="group relative h-full min-w-0 flex-1 cursor-pointer overflow-hidden rounded-[var(--radius-card)] transition-[flex-grow] duration-[900ms] ease-liorea"
                >
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className={`object-cover transition-all duration-[1100ms] ease-liorea ${
                      isActive
                        ? "scale-100 saturate-100"
                        : "scale-105 saturate-[0.55]"
                    }`}
                  />

                  {/* Scrim: heavier on the closed panels so the vertical title reads. */}
                  <div
                    aria-hidden
                    className={`absolute inset-0 transition-opacity duration-[900ms] ${
                      isActive
                        ? "bg-gradient-to-t from-ink/96 via-ink/58 to-ink/12"
                        : "bg-gradient-to-t from-ink/95 via-ink/72 to-ink/48"
                    }`}
                  />

                  {/* Closed state — number above a vertical, wide-tracked title. */}
                  <div
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 flex flex-col items-center gap-6 px-3 pb-8 transition-opacity duration-500 ${
                      isActive ? "opacity-0" : "opacity-100 delay-300"
                    }`}
                  >
                    <span className="[writing-mode:vertical-rl] rotate-180 font-sans text-[0.7rem] font-semibold tracking-[0.32em] text-ivory/90 uppercase">
                      {category.name}
                    </span>
                    <span className="font-display text-lg font-light text-champagne-pale">
                      {category.index}
                    </span>
                  </div>

                  {/* Open state. */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-end p-8 text-left transition-opacity duration-500 xl:p-10 ${
                      isActive
                        ? "opacity-100 delay-200"
                        : "pointer-events-none opacity-0"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        aria-hidden
                        strokeWidth={1}
                        className="h-8 w-8 text-champagne-pale"
                      />
                      <span aria-hidden className="rule-gold h-px flex-1" />
                      <span className="font-display text-lg font-light text-champagne-pale">
                        {category.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-[clamp(2rem,3vw,3rem)] leading-[1.04] font-light text-ivory">
                      {category.name}
                    </h3>

                    <p className="mt-4 max-w-md text-base leading-[1.75] text-ivory/80">
                      {category.descriptor}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {category.highlights.map((item) => (
                        <li
                          key={item}
                          className="label rounded-full border border-ivory/25 px-3.5 py-2 text-ivory/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <span className="btn-gold label mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3.5">
                      Explore Treatments
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ---------- Mobile / tablet: stacked cards ---------- */}
        <div className="mt-12 flex flex-col gap-5 sm:mt-14 lg:hidden">
          {serviceCategories.map((category, i) => {
            const Icon = categoryIcons[category.slug];
            return (
              <Reveal key={category.slug} delay={i * 60}>
                <button
                  type="button"
                  onClick={() => openCategory(category.slug)}
                  aria-label={`${category.name} — explore treatments`}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-[var(--radius-card)] text-left"
                >
                  <div className="relative aspect-4/5 w-full sm:aspect-16/11">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-liorea group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-ink/94 via-ink/45 to-ink/10"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <div className="flex items-center gap-4">
                      <Icon
                        aria-hidden
                        strokeWidth={1}
                        className="h-7 w-7 text-champagne-pale"
                      />
                      <span aria-hidden className="rule-gold h-px flex-1" />
                      <span className="font-display text-base font-light text-champagne-pale">
                        {category.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl leading-[1.05] font-light text-ivory sm:text-4xl">
                      {category.name}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">
                      {category.descriptor}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {category.highlights.map((item) => (
                        <li
                          key={item}
                          className="label rounded-full border border-ivory/25 px-3 py-1.5 text-ivory/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <span className="btn-gold label mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3">
                      Explore Treatments
                      <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
