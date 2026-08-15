"use client";

import { useId, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import type { Treatment } from "@/lib/services";
import { site } from "@/lib/site";

type Props = {
  treatment: Treatment;
  /** Editorial index within the category, e.g. "01". */
  number: string;
};

export default function TreatmentAccordion({ treatment, number }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = `${panelId}-button`;

  return (
    <div className="border-t border-line last:border-b">
      <h4>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full cursor-pointer items-start gap-4 py-6 text-left sm:gap-8 sm:py-8"
        >
          <span className="label mt-2 shrink-0 text-champagne/70 sm:mt-3">
            {number}
          </span>

          <span className="flex-1">
            <span className="block font-display text-2xl font-light leading-tight text-ink transition-colors duration-500 group-hover:text-champagne sm:text-3xl">
              {treatment.name}
            </span>
            <span className="mt-2.5 block max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {treatment.shortDescription}
            </span>
          </span>

          <span
            aria-hidden
            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/30 bg-white/70 text-champagne transition-colors duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ivory sm:mt-2"
          >
            {open ? (
              <Minus className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </span>
        </button>
      </h4>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="pb-10 sm:pl-[3.75rem] sm:pb-12"
      >
        <div className="grid gap-8 border-l border-champagne/30 pl-5 sm:pl-8 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="label text-champagne">The Treatment</p>
            <p className="mt-4 text-sm leading-[1.85] text-muted">
              {treatment.treatment}
            </p>
          </div>

          <div>
            <p className="label text-champagne">Benefits</p>
            <ul className="mt-4 flex flex-col gap-3">
              {treatment.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex gap-3 text-sm leading-[1.7] text-muted"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 h-px w-3 shrink-0 bg-champagne/60"
                  />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-champagne">What to Expect</p>
            <p className="mt-4 text-sm leading-[1.85] text-muted">
              {treatment.process}
            </p>
          </div>
        </div>

        <div className="mt-8 sm:pl-8">
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold label group inline-flex items-center gap-2 rounded-full px-6 py-3.5"
          >
            Book a Consultation
            <ArrowRight
              aria-hidden
              className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
