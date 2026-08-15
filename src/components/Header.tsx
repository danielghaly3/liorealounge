"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Wordmark from "./ui/Wordmark";
import { serviceNavItems } from "@/lib/services";
import { openCategory, scrollToId, TREATMENTS_ID } from "@/lib/nav";
import { site } from "@/lib/site";

const primaryLinks = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setServicesOpen(false);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close the dropdown when focus or a click leaves it.
  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node))
        setServicesOpen(false);
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node))
        setServicesOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [servicesOpen]);

  const goTo = useCallback((id: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    if (id === "top") {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    scrollToId(id);
  }, []);

  const goToCategory = useCallback((slug: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    openCategory(slug);
  }, []);

  const hoverOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const hoverClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const solid = scrolled || mobileOpen;
  const navText = solid ? "text-ink" : "text-ivory";

  return (
    // `backdrop-blur` must stay off <header> itself: a backdrop-filter would
    // make it the containing block for the fixed mobile menu below.
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500 ${
          mobileOpen
            ? "border-b border-line bg-ivory"
            : scrolled
              ? "border-b border-champagne/15 bg-ivory/80 shadow-[0_18px_50px_-38px_rgba(23,23,21,0.7)] backdrop-blur-xl"
              : "border-b border-transparent bg-gradient-to-b from-ink/55 to-transparent"
        }`}
      >
        <div className="shell flex h-20 items-center justify-between gap-6 lg:h-24">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              goTo("top");
            }}
            aria-label="Lioréa Lounge — back to top"
            className="shrink-0"
          >
            <Wordmark
              priority
              invert={!solid}
              className="h-5 w-auto transition-opacity duration-500 sm:h-6 lg:h-7"
            />
          </a>

          {/* ---------- Desktop navigation ---------- */}
          <nav
            aria-label="Primary"
            className={`hidden items-center gap-9 lg:flex ${navText} transition-colors duration-500`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                goTo("top");
              }}
              className="label link-underline cursor-pointer"
            >
              Home
            </button>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={hoverOpen}
              onMouseLeave={hoverClose}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
                className="label link-underline flex cursor-pointer items-center gap-1.5"
              >
                Services
                <ChevronDown
                  aria-hidden
                  className={`h-3.5 w-3.5 transition-transform duration-400 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="services-menu"
                className={`absolute top-full left-1/2 w-[20rem] -translate-x-1/2 pt-5 transition duration-300 ${
                  servicesOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
                <ul className="card-soft overflow-hidden rounded-[var(--radius-tile)] py-2">
                  {serviceNavItems.map((item) => (
                    <li key={item.slug}>
                      <button
                        type="button"
                        tabIndex={servicesOpen ? 0 : -1}
                        onClick={() => goToCategory(item.slug)}
                        className="group flex w-full cursor-pointer items-baseline gap-3 px-5 py-3 text-left transition-colors duration-300 hover:bg-blush/60"
                      >
                        <span className="label text-champagne/70">
                          {item.index}
                        </span>
                        <span className="font-display text-xl font-light text-ink transition-colors duration-300 group-hover:text-champagne">
                          {item.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {primaryLinks.slice(1).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => goTo(link.id)}
                className="label link-underline cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold label hidden items-center rounded-full px-6 py-3 sm:inline-flex"
            >
              Book Now
            </a>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className={`-mr-2 cursor-pointer p-2 transition-colors duration-500 lg:hidden ${navText}`}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" aria-hidden />
              ) : (
                <Menu className="h-6 w-6" aria-hidden />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Mobile menu ---------- */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto border-t border-line bg-ivory lg:hidden"
      >
        <div className="shell flex min-h-full flex-col py-10">
          <nav aria-label="Mobile" className="flex flex-col">
            <button
              type="button"
              onClick={() => goTo("top")}
              className="border-b border-line py-4 text-left font-display text-3xl font-light text-ink"
            >
              Home
            </button>

            <div className="border-b border-line py-5">
              <p className="label mb-4 text-champagne">Services</p>
              <ul className="flex flex-col gap-3.5">
                {serviceNavItems.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => goToCategory(item.slug)}
                      className="flex w-full items-baseline gap-3 text-left"
                    >
                      <span className="label text-champagne/60">
                        {item.index}
                      </span>
                      <span className="font-display text-2xl font-light text-ink">
                        {item.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {primaryLinks.slice(1).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => goTo(link.id)}
                className="border-b border-line py-4 text-left font-display text-3xl font-light text-ink"
              >
                {link.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => goTo(TREATMENTS_ID)}
              className="border-b border-line py-4 text-left font-display text-3xl font-light text-ink"
            >
              Treatments
            </button>
          </nav>

          <div className="mt-auto pt-10">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold label flex w-full items-center justify-center rounded-full px-6 py-5"
            >
              Book Now
            </a>
            <div className="mt-6 flex flex-col gap-1 text-sm text-muted">
              <a href={site.phoneHref} className="link-underline w-fit">
                {site.phone}
              </a>
              <a href={site.emailHref} className="link-underline w-fit">
                {site.email}
              </a>
              <p className="pt-2">
                {site.hours.label} · {site.hours.time}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
