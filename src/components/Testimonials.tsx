"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";
import { testimonials } from "@/lib/testimonials";
import { serviceCategories } from "@/lib/services";
import { site } from "@/lib/site";

/** Every figure here is verifiable from Lioréa's own site — nothing invented. */
const facts = [
  { value: site.googleRating, label: "Rated on Google", star: true },
  { value: String(serviceCategories.length), label: "Disciplines" },
  { value: "7", label: "Days a Week" },
  { value: "1", label: "Destination" },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (delta: number) =>
    setIndex((i) => (i + delta + testimonials.length) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="glow-warm relative overflow-hidden bg-gradient-to-b from-ivory to-blush/70 py-24 sm:py-28 lg:py-36"
    >
      <div className="shell relative">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <Eyebrow>Client Reviews</Eyebrow>
            <div
              className="flex items-center gap-1.5"
              aria-label={`Rated ${site.googleRating} out of 5 on Google`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  aria-hidden
                  className="h-4 w-4 fill-champagne-light text-champagne-light"
                />
              ))}
              <span className="label ml-2 text-muted">
                {site.googleRating} on Google
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.06] font-light text-ink lg:col-span-4">
              What our
              <br />
              <span className="text-gold italic">clients say</span>
            </h2>

            <div className="card-soft rounded-[var(--radius-card)] p-7 sm:p-10 lg:col-span-8">
              <blockquote
                key={index}
                aria-live="polite"
                className="font-display text-[clamp(1.4rem,2.5vw,2.2rem)] leading-[1.42] font-light text-ink"
              >
                <span className="text-champagne">&ldquo;</span>
                {active.quote}
                <span className="text-champagne">&rdquo;</span>
              </blockquote>

              <div className="rule-gold mt-9" />

              <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-display text-xl font-light text-ink">
                    {active.name}
                  </p>
                  <p className="label mt-2 text-champagne">{active.service}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="label text-muted">
                    {String(index + 1).padStart(2, "0")}
                    <span className="mx-1.5 text-line">/</span>
                    {String(testimonials.length).padStart(2, "0")}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      aria-label="Previous review"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white/70 text-ink transition-colors duration-500 hover:border-champagne hover:bg-champagne hover:text-ivory"
                    >
                      <ArrowLeft aria-hidden className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      aria-label="Next review"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white/70 text-ink transition-colors duration-500 hover:border-champagne hover:bg-champagne hover:text-ivory"
                    >
                      <ArrowRight aria-hidden className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------- Verified fact rail ---------- */}
        <Reveal delay={180}>
          <dl className="mt-16 grid grid-cols-2 gap-y-10 sm:mt-20 lg:grid-cols-4">
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`px-4 text-center ${
                  i < facts.length - 1 ? "lg:border-r lg:border-line" : ""
                } ${i % 2 === 0 ? "border-r border-line lg:border-r" : ""}`}
              >
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="flex items-start justify-center gap-1 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none font-light text-ink">
                    {fact.value}
                    {"star" in fact && (
                      <Star
                        aria-hidden
                        className="mt-1 h-4 w-4 fill-champagne-light text-champagne-light"
                      />
                    )}
                  </span>
                  <span className="label mt-3 block text-muted">
                    {fact.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
