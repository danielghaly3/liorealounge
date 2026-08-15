/**
 * Small cross-component channel used by the header (and any other link) to
 * both scroll to the treatment explorer and activate a specific category.
 */
export const TREATMENTS_ID = "treatments";
export const CATEGORY_EVENT = "liorea:select-category";

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Scroll to the treatment explorer and switch it to `slug`. */
export function openCategory(slug: string) {
  window.dispatchEvent(
    new CustomEvent<string>(CATEGORY_EVENT, { detail: slug }),
  );
  scrollToId(TREATMENTS_ID);
  if (history.replaceState) {
    history.replaceState(null, "", `#${TREATMENTS_ID}-${slug}`);
  }
}
