import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="glow-warm relative overflow-hidden bg-gradient-to-b from-blush/70 to-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Visit Lioréa</Eyebrow>
              <h2 className="mt-7 font-display text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04] text-ink">
                In the heart
                <br />
                of Brampton
              </h2>

              <dl className="card-soft mt-12 flex flex-col rounded-[var(--radius-card)] px-6 py-2 sm:px-8">
                <div className="flex gap-5 border-b border-line py-6">
                  <MapPin
                    aria-hidden
                    strokeWidth={1.2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-champagne"
                  />
                  <div>
                    <dt className="label text-muted">Address</dt>
                    <dd className="mt-2.5 text-base leading-relaxed text-ink">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                      <br />
                      {site.address.city}, {site.address.region}{" "}
                      {site.address.postalCode}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-5 border-b border-line py-6">
                  <Clock
                    aria-hidden
                    strokeWidth={1.2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-champagne"
                  />
                  <div>
                    <dt className="label text-muted">Hours</dt>
                    <dd className="mt-2.5 text-base text-ink">
                      {site.hours.label}
                      <br />
                      {site.hours.time}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-5 border-b border-line py-6">
                  <Phone
                    aria-hidden
                    strokeWidth={1.2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-champagne"
                  />
                  <div>
                    <dt className="label text-muted">Phone</dt>
                    <dd className="mt-2.5 text-base text-ink">
                      <a href={site.phoneHref} className="link-underline">
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-5 py-6">
                  <Mail
                    aria-hidden
                    strokeWidth={1.2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-champagne"
                  />
                  <div>
                    <dt className="label text-muted">Email</dt>
                    <dd className="mt-2.5 text-base text-ink">
                      <a href={site.emailHref} className="link-underline">
                        {site.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label link-underline text-ink"
                >
                  Instagram
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label link-underline text-ink"
                >
                  Facebook
                </a>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label link-underline text-champagne"
                >
                  Book Online
                </a>
              </div>
            </Reveal>
          </div>

          {/* Visual + map link */}
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-frame)] shadow-[0_50px_90px_-60px_rgba(23,23,21,0.85)] lg:aspect-4/5">
              <Image
                src="/images/sections/contact-interior.jpg"
                alt="A calm Lioréa treatment room with soft ambient lighting"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
              />

              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-dark group absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-[var(--radius-tile)] px-5 py-4 transition-colors duration-500 hover:bg-ink/85 sm:inset-x-6 sm:bottom-6 sm:px-7 sm:py-5"
              >
                <span>
                  <span className="label block text-champagne-pale">
                    Get Directions
                  </span>
                  <span className="mt-1.5 block text-sm text-ivory/85">
                    {site.address.line1}, {site.address.city}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-ivory transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
