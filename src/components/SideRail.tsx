"use client";

import { useEffect, useState } from "react";
import { FacebookIcon, InstagramIcon } from "./ui/SocialIcons";
import { scrollToId } from "@/lib/nav";
import { site } from "@/lib/site";

const stops = [
  { id: "top", label: "Home" },
  { id: "services", label: "Services" },
  { id: "treatments", label: "Treatments" },
  { id: "about", label: "About" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

/**
 * Slim vertical progress rail with circular social buttons, borrowed from the
 * "Antique Parian" reference. Purely supplementary navigation — it only appears
 * where there is real gutter space beside the 90rem shell, and every stop is
 * reachable from the header and footer without it.
 */
export default function SideRail() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = stops
      .map((s) => document.getElementById(s.id))
      .filter((el) => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-8 [@media(min-width:1620px)]:flex"
    >
      <ul className="pointer-events-auto flex flex-col items-center gap-4">
        {stops.map((stop) => {
          const isActive = stop.id === active;
          return (
            <li key={stop.id}>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => scrollToId(stop.id)}
                title={stop.label}
                className={`block cursor-pointer rounded-full transition-all duration-500 ease-liorea ${
                  isActive
                    ? "h-2.5 w-2.5 bg-champagne"
                    : "h-1.5 w-1.5 bg-ink/25 hover:bg-champagne/70"
                }`}
              />
            </li>
          );
        })}
      </ul>

      <span aria-hidden className="h-14 w-px bg-line" />

      <div className="pointer-events-auto flex flex-col gap-3">
        <a
          href={site.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          title="Instagram"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/70 text-muted transition-colors duration-500 hover:border-champagne hover:bg-champagne hover:text-ivory"
        >
          <InstagramIcon />
        </a>
        <a
          href={site.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          title="Facebook"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/70 text-muted transition-colors duration-500 hover:border-champagne hover:bg-champagne hover:text-ivory"
        >
          <FacebookIcon />
        </a>
      </div>
    </div>
  );
}
