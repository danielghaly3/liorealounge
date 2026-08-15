/**
 * Verified business information for Lioréa Lounge.
 * Source: https://liorealounge.ca (contact + footer) — do not guess these values.
 */
export const site = {
  name: "Lioréa Lounge",
  shortName: "Lioréa",
  descriptor: "Beauty · Aesthetics · Wellness",
  city: "Brampton",
  province: "Ontario",

  address: {
    line1: "6241 Mayfield Road",
    line2: "Unit 133 & 134",
    city: "Brampton",
    region: "ON",
    postalCode: "L7A 0C4",
    country: "CA",
  },

  phone: "+1-905-913-0003",
  phoneHref: "tel:+19059130003",
  email: "info@liorealounge.ca",
  emailHref: "mailto:info@liorealounge.ca",

  hours: {
    label: "Monday – Sunday",
    time: "10:00 AM – 8:00 PM",
  },

  bookingUrl: "https://booking.mangomint.com/liorealounge",
  mapsUrl: "https://maps.app.goo.gl/Pgt16h9G5Ew6ruvA6",

  social: {
    instagram: "https://www.instagram.com/liorealounge/",
    instagramHandle: "@liorealounge",
    facebook: "https://www.facebook.com/profile.php?id=61567403382921",
  },

  /** Rating shown on the current Lioréa website's review module. */
  googleRating: "4.9",
} as const;

export const addressOneLine = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
