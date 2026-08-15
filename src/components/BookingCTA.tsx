import { ArrowRight, Phone } from "lucide-react";
import Reveal from "./ui/Reveal";
import { site } from "@/lib/site";

export default function BookingCTA() {
  return (
    <section
      id="book"
      className="glow-dark relative overflow-hidden bg-ink text-ivory"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(221,199,155,0.5)_1px,transparent_1px)] [background-size:72px_72px]"
      />

      <div className="shell relative py-24 sm:py-28 lg:py-32">
        <Reveal>
          <div className="glass-dark rounded-[var(--radius-frame)] px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
            <p className="label flex items-center justify-center gap-3 text-champagne-pale">
              <span aria-hidden className="h-px w-8 bg-champagne-pale/50" />
              Your Lioréa Experience
              <span aria-hidden className="h-px w-8 bg-champagne-pale/50" />
            </p>

            <h2 className="mx-auto mt-8 max-w-4xl font-display text-[clamp(2.6rem,7vw,6rem)] leading-[1] font-light text-ivory">
              Ready when
              <span className="text-gold italic"> you are.</span>
            </h2>

            <p className="mx-auto mt-8 max-w-xl text-base leading-[1.85] text-ivory/70 sm:text-lg">
              Discover personalized beauty, aesthetics and wellness care in the
              heart of Brampton.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold label group inline-flex w-full items-center justify-center gap-2 rounded-full px-9 py-4.5 sm:w-auto"
              >
                Book Your Appointment
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </a>
              <a
                href={site.phoneHref}
                className="label inline-flex w-full items-center justify-center gap-2 rounded-full border border-ivory/30 px-9 py-4.5 text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory/10 sm:w-auto"
              >
                <Phone aria-hidden className="h-4 w-4" />
                Call Us
              </a>
            </div>

            <p className="mt-8 text-sm text-ivory/45">
              {site.hours.label} · {site.hours.time}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
