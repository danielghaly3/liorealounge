"use client";

import Wordmark from "./ui/Wordmark";
import { serviceNavItems } from "@/lib/services";
import { openCategory, scrollToId } from "@/lib/nav";
import { site } from "@/lib/site";

const explore = [
  { label: "About", id: "about" },
  { label: "Treatments", id: "treatments" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  return (
    <footer className="glow-dark relative overflow-hidden bg-ink text-ivory">
      <div className="shell relative py-16 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Wordmark invert className="h-6 w-auto sm:h-7" />
            <p className="label mt-6 text-champagne-pale">{site.descriptor}</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">
              A full-service MedSpa and salon destination on Mayfield Road in
              Brampton, Ontario.
            </p>
          </div>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <p className="label text-ivory/40">Services</p>
            <ul className="mt-6 flex flex-col gap-3.5">
              {serviceNavItems.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => openCategory(item.slug)}
                    className="link-underline cursor-pointer text-left text-sm text-ivory/75 transition-colors duration-500 hover:text-ivory"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore */}
          <nav aria-label="Explore" className="lg:col-span-2">
            <p className="label text-ivory/40">Explore</p>
            <ul className="mt-6 flex flex-col gap-3.5">
              {explore.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(item.id)}
                    className="link-underline cursor-pointer text-left text-sm text-ivory/75 transition-colors duration-500 hover:text-ivory"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-sm text-champagne-pale"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="label text-ivory/40">Get in Touch</p>
            <ul className="mt-6 flex flex-col gap-3.5 text-sm text-ivory/75">
              <li>
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.city}, {site.address.region}{" "}
                {site.address.postalCode}
              </li>
              <li>
                <a href={site.phoneHref} className="link-underline">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="link-underline">
                  {site.email}
                </a>
              </li>
              <li className="text-ivory/55">
                {site.hours.label} · {site.hours.time}
              </li>
            </ul>

            <div className="mt-6 flex gap-6">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="label link-underline text-ivory/75"
              >
                Instagram
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="label link-underline text-ivory/75"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} Lioréa Lounge. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a
              href="https://liorealounge.ca/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-xs text-ivory/40 hover:text-ivory/70"
            >
              Privacy
            </a>
            <a
              href="https://liorealounge.ca/terms-of-use/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-xs text-ivory/40 hover:text-ivory/70"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
