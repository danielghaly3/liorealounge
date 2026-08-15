"use client";

import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";
import { serviceCategories } from "@/lib/services";
import { categoryIcons } from "@/lib/icons";
import { openCategory } from "@/lib/nav";

export default function Intro() {
  return (
    <section
      id="intro"
      className="glow-warm relative overflow-hidden bg-gradient-to-b from-ivory via-ivory to-blush/70 pt-24 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>The Lioréa Experience</Eyebrow>
              <h2 className="mt-8 font-display text-[clamp(2.2rem,5.2vw,4.4rem)] leading-[1.04] font-light text-ink">
                One destination.
                <br />
                Every detail
                <span className="text-gold italic"> considered.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-4">
            <Reveal delay={120}>
              <div className="max-w-2xl lg:ml-auto lg:max-w-md">
                <p className="text-base leading-[1.85] text-muted sm:text-lg">
                  Lioréa brings advanced aesthetics, skin health, laser, hair
                  artistry and restorative wellness into a single, considered
                  environment in Brampton. Everything begins with a consultation
                  — what you want, what your skin or hair actually needs, and
                  the most sensible way to get there.
                </p>
                <p className="mt-6 text-base leading-[1.85] text-muted">
                  One team. One space. No need to book across three different
                  places to feel like yourself again.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---------- Discipline rail ---------- */}
        <Reveal delay={200}>
          <div className="rule-gold mt-16 sm:mt-20" />
          <ul className="no-scrollbar mt-8 -mx-6 flex gap-3 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {serviceCategories.map((category) => {
              const Icon = categoryIcons[category.slug];
              return (
                <li key={category.slug} className="w-40 shrink-0 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => openCategory(category.slug)}
                    className="card-soft group flex h-full w-full cursor-pointer flex-col items-center gap-4 rounded-[var(--radius-tile)] px-4 py-7 text-center transition-all duration-700 ease-liorea hover:-translate-y-1 hover:border-champagne/45 hover:shadow-[0_30px_60px_-40px_rgba(159,127,70,0.7)]"
                  >
                    <Icon
                      aria-hidden
                      strokeWidth={1}
                      className="h-7 w-7 text-champagne transition-transform duration-700 ease-liorea group-hover:scale-110"
                    />
                    <span className="label text-ink/75">{category.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
