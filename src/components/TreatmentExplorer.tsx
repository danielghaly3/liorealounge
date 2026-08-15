"use client";

import { useEffect, useState } from "react";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";
import TreatmentAccordion from "./TreatmentAccordion";
import { serviceCategories } from "@/lib/services";
import { CATEGORY_EVENT, TREATMENTS_ID } from "@/lib/nav";
import { site } from "@/lib/site";

export default function TreatmentExplorer() {
  // Opens on Skin & Facials so the explorer leads with the MedSpa side of the
  // business rather than hair.
  const [active, setActive] = useState("skin-facials");

  // Single activation channel: the header dropdown, the mobile menu, the
  // service overview rows, the footer and deep links such as
  // #treatments-medical-aesthetics all arrive through this one event.
  useEffect(() => {
    const onSelect = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail;
      if (serviceCategories.some((c) => c.slug === slug)) setActive(slug);
    };
    window.addEventListener(CATEGORY_EVENT, onSelect);

    const fromHash = window.location.hash.replace(`#${TREATMENTS_ID}-`, "");
    if (fromHash) {
      window.dispatchEvent(
        new CustomEvent<string>(CATEGORY_EVENT, { detail: fromHash }),
      );
    }

    return () => window.removeEventListener(CATEGORY_EVENT, onSelect);
  }, []);

  const category =
    serviceCategories.find((c) => c.slug === active) ?? serviceCategories[0];

  return (
    <section
      id={TREATMENTS_ID}
      className="glow-warm relative overflow-hidden bg-gradient-to-b from-ivory via-blush/60 to-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="shell relative">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>Treatment Explorer</Eyebrow>
              <h2 className="mt-7 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1.04] text-ink">
                Explore our treatments
              </h2>
            </div>
            <p className="max-w-md text-base leading-[1.8] text-muted lg:col-span-5 lg:pb-2">
              Learn what each treatment involves, what it may help with and what
              to expect during your visit. Suitability is always confirmed in
              consultation, and results vary between individuals.
            </p>
          </div>
        </Reveal>

        {/* ---------- Category tabs ---------- */}
        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Treatment categories"
            className="no-scrollbar mt-14 -mx-6 flex gap-2 overflow-x-auto px-6 sm:mt-16 md:mx-0 md:flex-wrap md:gap-3 md:overflow-visible md:px-0"
          >
            {serviceCategories.map((c) => {
              const isActive = c.slug === active;
              return (
                <button
                  key={c.slug}
                  role="tab"
                  type="button"
                  id={`tab-${c.slug}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${c.slug}`}
                  onClick={() => setActive(c.slug)}
                  className={`label shrink-0 cursor-pointer rounded-full border px-5 py-3.5 whitespace-nowrap transition-all duration-500 ${
                    isActive
                      ? "btn-gold border-transparent"
                      : "border-line bg-white/60 text-muted hover:border-champagne/50 hover:text-champagne"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ---------- Active category panel ---------- */}
        <div
          role="tabpanel"
          id={`panel-${category.slug}`}
          aria-labelledby={`tab-${category.slug}`}
          key={category.slug}
          className="mt-12 sm:mt-14"
        >
          <div className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-display text-2xl font-light text-ink sm:text-3xl">
              {category.index}
              <span className="mx-3 text-champagne/50">/</span>
              {category.name}
            </p>
            <p className="text-sm text-muted">
              {category.treatments.length}{" "}
              {category.treatments.length === 1 ? "treatment" : "treatments"}
            </p>
          </div>

          <div>
            {category.treatments.map((treatment, i) => (
              <TreatmentAccordion
                key={treatment.slug}
                treatment={treatment}
                number={String(i + 1).padStart(2, "0")}
              />
            ))}
          </div>

          <div className="card-soft mt-12 flex flex-col gap-5 rounded-[var(--radius-card)] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <p className="max-w-xl text-base leading-relaxed text-muted">
              Not sure which treatment is right for you? Book a consultation and
              we&rsquo;ll plan it together.
            </p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold label shrink-0 rounded-full px-7 py-4 text-center"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
