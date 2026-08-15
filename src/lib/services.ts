/**
 * Structured service architecture for Lioréa Lounge.
 *
 * This file is the single source of truth for the homepage service overview,
 * the header dropdown and the treatment explorer. It is deliberately shaped so
 * each category can later become `/services/[category]` and each treatment
 * `/services/[category]/[treatment]` without restructuring the content.
 *
 * Copy rules applied here:
 *  - No prices, durations, session counts, downtime or practitioner claims.
 *  - Consultation-led, "designed to" / "may help" / "results vary" language.
 *  - Treatments and technology names are drawn from liorealounge.ca where the
 *    site confirms them (Alma Soprano ICE, DermaSpark, Japanese Head Spa,
 *    medical-grade peels, microneedling, under-eye and body treatments).
 */

export type Treatment = {
  slug: string;
  name: string;
  shortDescription: string;
  /** "The Treatment" — what it is. */
  treatment: string;
  /** "Benefits" — 2–4 short, responsibly worded points. */
  benefits: string[];
  /** "What to Expect" — the shape of the appointment. */
  process: string;
};

export type ServiceCategory = {
  slug: string;
  /** Editorial index, e.g. "01". */
  index: string;
  name: string;
  /** One-line positioning descriptor used on the overview rows. */
  descriptor: string;
  /** Short service labels used as chips on the overview rows. */
  highlights: string[];
  image: string;
  imageAlt: string;
  treatments: Treatment[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "hair-styling",
    index: "01",
    name: "Hair & Styling",
    descriptor:
      "Precision artistry, personalized colour and restorative hair care.",
    highlights: ["Cuts", "Colour", "Blowouts", "Hair Treatments"],
    image: "/images/services/hair-styling.jpg",
    imageAlt:
      "A stylist's hand resting on a client's long, softly waved blonde hair after styling",
    treatments: [
      {
        slug: "hair-cuts",
        name: "Hair Cuts",
        shortDescription:
          "Consultation-led cutting shaped around your hair's texture and how you actually wear it.",
        treatment:
          "Every cut begins with a conversation about your hair type, density, growth patterns and daily routine. Your stylist then shapes the cut around your features and lifestyle, finishing with a style so you leave knowing how to recreate it at home.",
        benefits: [
          "A shape designed for your hair's natural texture and movement",
          "Easier day-to-day styling between appointments",
          "A finish that suits how you actually wear your hair",
        ],
        process:
          "Consultation, shampoo and scalp cleanse, precision cut, then a blow-dry and finish.",
      },
      {
        slug: "hair-colour",
        name: "Hair Colour",
        shortDescription:
          "Custom colour, from root refreshes and gloss to dimensional highlights and balayage.",
        treatment:
          "Colour is formulated for you after assessing your current tone, hair history and condition. Work ranges from root touch-ups and tonal refreshes through to highlights, balayage and full-colour changes.",
        benefits: [
          "Tone and depth matched to your colouring and preference",
          "Dimension and softness rather than flat, uniform colour",
          "A maintenance plan you can realistically keep up with",
        ],
        process:
          "Colour consultation and formulation, application, processing, wash and conditioning treatment, then a blow-dry finish. Results vary depending on your starting colour and hair history.",
      },
      {
        slug: "blowouts",
        name: "Blowouts",
        shortDescription:
          "A polished, long-wearing finish for events, occasions or simply because.",
        treatment:
          "A wash, scalp cleanse and professional blow-dry, styled smooth, soft or with volume depending on the finish you are after.",
        benefits: [
          "A styled, camera-ready finish that holds",
          "A restorative cleanse and scalp massage",
          "Ideal ahead of events, photography or travel",
        ],
        process:
          "Shampoo and conditioning, scalp massage, then blow-dry and styling.",
      },
      {
        slug: "hair-treatments",
        name: "Hair Treatments",
        shortDescription:
          "Restorative conditioning and scalp care, including our Japanese Head Spa ritual.",
        treatment:
          "Conditioning and scalp treatments are selected for the condition of your hair. Our Japanese Head Spa ritual combines a deep scalp cleanse, high-flow water therapy, steam and massage to lift product and sebum buildup while relieving tension.",
        benefits: [
          "Deep cleansing of product, oil and environmental buildup",
          "May help improve softness, shine and manageability",
          "A calmer, more comfortable scalp",
        ],
        process:
          "Hair and scalp assessment, treatment application, processing with steam or massage, then rinse and style.",
      },
    ],
  },
  {
    slug: "skin-facials",
    index: "02",
    name: "Skin & Facials",
    descriptor:
      "Advanced treatments designed to refresh, restore and support healthier-looking skin.",
    highlights: ["Advanced Facials", "Skin Rejuvenation", "Peels", "Under-Eye"],
    image: "/images/services/skin-facials.jpg",
    imageAlt:
      "A client resting on a treatment bed while an esthetician performs a facial treatment in warm light",
    treatments: [
      {
        slug: "advanced-facials",
        name: "Advanced Facials",
        shortDescription:
          "Clinical-grade facials built around a professional skin analysis rather than a fixed menu.",
        treatment:
          "Each facial opens with a professional skin analysis, and the protocol is then customized to your skin type and concerns. Options at Lioréa include radiofrequency skin tightening, microcurrent, LED, microdermabrasion, dermaplaning and oxygen-based treatments.",
        benefits: [
          "A protocol matched to your skin rather than a one-size treatment",
          "Designed to support hydration, texture and overall clarity",
          "Can be adapted as your skin changes through the seasons",
        ],
        process:
          "Consultation and skin analysis, cleanse, the customized treatment protocol, then finishing products and aftercare guidance. Results vary from person to person.",
      },
      {
        slug: "skin-rejuvenation",
        name: "Skin Rejuvenation",
        shortDescription:
          "Microneedling and oxygenating treatments designed to support the skin's own renewal.",
        treatment:
          "Our DermaSpark microneedling — also known as collagen induction therapy — uses ultra-fine sterile needles to create microscopic channels that prompt the skin's natural repair response. DermaSpark Oxy facials exfoliate, infuse active serums and oxygenate the skin for a fresher-looking finish.",
        benefits: [
          "Designed to support skin texture and firmness over a course of treatments",
          "May help soften the appearance of fine lines and uneven texture",
          "Can be paired with serum infusion for targeted concerns",
        ],
        process:
          "Consultation to confirm suitability, cleanse and preparation, the treatment itself, then soothing products and aftercare guidance. Results build gradually and vary between individuals.",
      },
      {
        slug: "medical-grade-peels",
        name: "Medical-Grade Peels",
        shortDescription:
          "Professional peels customized to your skin's condition and goals.",
        treatment:
          "Medical-grade peels are selected and layered based on your specific concerns — from congestion and uneven tone through to texture and the visible signs of ageing. They work by loosening the bonds between dulled surface cells so they shed and reveal fresher skin beneath.",
        benefits: [
          "Designed to brighten and smooth the look of the skin's surface",
          "Can support clarity in congested or oil-prone skin",
          "Strength and formulation adjusted to your tolerance",
        ],
        process:
          "Skin consultation, cleanse and prep, application of the selected peel, then neutralizing, finishing products and aftercare guidance. A patch test or preparation period may be recommended first.",
      },
      {
        slug: "under-eye-treatments",
        name: "Under-Eye Treatments",
        shortDescription:
          "Focused therapies for the delicate skin around the eyes.",
        treatment:
          "The skin around the eyes is far thinner than the rest of the face and is often the first area to show fatigue. These treatments use specialized eye-safe formulations along with gentle massage and microcurrent techniques to target puffiness, dullness and fine dehydration lines.",
        benefits: [
          "Designed to reduce the look of puffiness and fluid retention",
          "May help brighten the appearance of dark circles",
          "Softens the look of fine dehydration lines",
        ],
        process:
          "Assessment of the eye area, gentle cleanse, the targeted treatment with massage or lymphatic techniques, then finishing eye care.",
      },
      {
        slug: "body-treatments",
        name: "Body & Back Treatments",
        shortDescription:
          "Clinical skin care for the back, neck, décolletage and arms.",
        treatment:
          "Skin below the jawline deals with friction, perspiration and sun exposure, which can lead to congestion on the back, textural bumps on the arms and early crepiness across the neck and décolletage. These treatments bring facial-level protocols — steam, professional exfoliation and extractions — to those areas.",
        benefits: [
          "Thorough cleansing of hard-to-reach congested areas",
          "Designed to smooth the look of rough or bumpy texture",
          "Targeted care for the neck and décolletage",
        ],
        process:
          "Skin assessment, cleanse and steam, professional exfoliation and extractions where appropriate, then soothing finishing products.",
      },
    ],
  },
  {
    slug: "laser-hair-removal",
    index: "03",
    name: "Laser & Hair Removal",
    descriptor:
      "Modern hair-removal solutions delivered with precision, comfort and care.",
    highlights: ["Laser Hair Removal", "Precision Waxing", "Threading"],
    image: "/images/services/laser-hair-removal.jpg",
    imageAlt:
      "Close-up of a laser hair removal handpiece being used on smooth skin in a treatment room",
    treatments: [
      {
        slug: "laser-hair-removal",
        name: "Laser Hair Removal",
        shortDescription:
          "Alma Soprano ICE technology, suitable across all Fitzpatrick skin types.",
        treatment:
          "Lioréa uses Alma Soprano ICE laser technology, which targets the hair follicle beneath the surface of the skin to disrupt its growth cycle. The system is designed to be comfortable and is suitable across all Fitzpatrick skin types, from very fair through to deeply tanned skin. Treatment areas are available for both women and men.",
        benefits: [
          "Designed to reduce hair growth progressively over a course of sessions",
          "An alternative to shaving and waxing for those prone to ingrown hairs and razor bumps",
          "Can be tailored to full removal or to thinning density only",
        ],
        process:
          "A consultation confirms your suitability and treatment plan, the area is prepared, and the handpiece is passed over the skin with cooling applied throughout. Hair reduction develops over a series of sessions and results vary between individuals.",
      },
      {
        slug: "precision-waxing",
        name: "Precision Waxing",
        shortDescription:
          "Clean, hygienic waxing for the face and body, for women and men.",
        treatment:
          "Waxing services cover the face and body using premium hard and soft waxes chosen for the area being treated. Lioréa maintains a strict sanitization protocol, including a no double-dipping policy.",
        benefits: [
          "Smooth results that last longer than shaving",
          "Formulations selected for the sensitivity of each area",
          "Strict hygiene standards throughout",
        ],
        process:
          "A short consultation about the area and your skin's sensitivity, preparation and cleansing, the wax itself, then a soothing post-treatment product.",
      },
      {
        slug: "threading",
        name: "Threading",
        shortDescription:
          "Precise brow shaping and facial hair removal using 100% organic cotton thread.",
        treatment:
          "Threading removes even very fine hair from the root using a twisted cotton thread rather than heat or adhesive, which makes it well suited to the delicate skin of the face. Our technicians map your features first so the brow shape works with your face rather than against it.",
        benefits: [
          "Precise definition and clean brow shaping",
          "Removes fine hair that other methods can miss",
          "Gentle on delicate facial skin",
        ],
        process:
          "Brow mapping and a discussion of the shape you want, the threading itself, then a soothing finish.",
      },
    ],
  },
  {
    slug: "medical-aesthetics",
    index: "04",
    name: "Medical Aesthetics",
    descriptor:
      "Personalized aesthetic and wellness treatments delivered through a consultation-led approach.",
    highlights: ["Injectables", "Botox", "PRP", "IV Therapy", "Vitamin Drips"],
    image: "/images/services/medical-aesthetics.jpg",
    imageAlt:
      "A client receiving a precise aesthetic treatment to the face in a calm, low-lit clinic room",
    treatments: [
      {
        slug: "injectables",
        name: "Injectables",
        shortDescription:
          "Consultation-led injectable treatments planned around your features and goals.",
        treatment:
          "Injectable treatments always begin with a consultation. Your facial proportions, skin quality, medical history and the outcome you are hoping for are discussed before anything is recommended, and a plan is only made once suitability has been confirmed.",
        benefits: [
          "A plan built around your features rather than a fixed template",
          "Considered, gradual approach to changes in the face",
          "Recommendations made only after suitability is assessed",
        ],
        process:
          "A consultation and assessment, a discussion of options and what they can and cannot do, and — where appropriate — a treatment plan. Suitability, aftercare and results are discussed with you directly. Results vary.",
      },
      {
        slug: "botox",
        name: "Botox",
        shortDescription:
          "A neuromodulator treatment used to soften the appearance of expression lines.",
        treatment:
          "Botox is a neuromodulator that temporarily relaxes the specific muscles responsible for repeated facial expressions. It is used in small, targeted amounts to soften the appearance of lines that form through movement, such as across the forehead and around the eyes.",
        benefits: [
          "Designed to soften the look of expression lines",
          "Targeted to specific areas rather than the whole face",
          "Effects are temporary and can be reviewed over time",
        ],
        process:
          "A consultation confirms whether the treatment is appropriate for you and which areas are being addressed. Treatment is carried out in-clinic and aftercare guidance is provided. Results develop gradually, are temporary and vary between individuals.",
      },
      {
        slug: "prp",
        name: "PRP",
        shortDescription:
          "Platelet-rich plasma treatments prepared from a small sample of your own blood.",
        treatment:
          "PRP uses a small sample of your own blood, which is processed to concentrate its platelets before being reintroduced to the treatment area. It is used in aesthetic practice to support the skin's own repair processes and is always preceded by a consultation.",
        benefits: [
          "Uses a preparation derived from your own blood",
          "Designed to support the skin's natural repair response",
          "Often planned as a course rather than a single session",
        ],
        process:
          "A consultation to confirm suitability, a small blood draw, preparation of the plasma, then treatment of the assessed area followed by aftercare guidance. Results build gradually and vary.",
      },
      {
        slug: "iv-therapy",
        name: "IV Therapy",
        shortDescription:
          "Intravenous hydration and nutrient therapy, recommended only after consultation.",
        treatment:
          "IV therapy delivers fluids and nutrients intravenously in a comfortable, monitored setting. Formulations are discussed during your consultation, and health history is reviewed before any treatment is recommended.",
        benefits: [
          "Delivered in a calm, private and supervised environment",
          "Formulation discussed and selected with you",
          "Can support general hydration and wellbeing",
        ],
        process:
          "A consultation and health review, placement of the line, then a comfortable rest period while the infusion runs. Suitability is confirmed first and outcomes vary between individuals.",
      },
      {
        slug: "vitamin-drips",
        name: "Vitamin Drips",
        shortDescription:
          "Targeted vitamin and nutrient blends selected during consultation.",
        treatment:
          "Vitamin drips are nutrient blends delivered intravenously. Which blend — if any — is appropriate is determined during your consultation, taking your health history and goals into account.",
        benefits: [
          "Blend selected against your goals and health history",
          "Administered in a private, restful setting",
          "Can be scheduled as an occasional or ongoing part of your routine",
        ],
        process:
          "Consultation and health review, selection of the appropriate blend, then the infusion in a comfortable treatment room. Not suitable for everyone; suitability is confirmed beforehand and results vary.",
      },
    ],
  },
  {
    slug: "massage-body-work",
    index: "05",
    name: "Massage & Body Work",
    descriptor:
      "Restorative body care focused on relaxation, recovery and overall wellbeing.",
    highlights: ["Registered Massage Therapy"],
    image: "/images/services/massage-body-work.jpg",
    imageAlt:
      "A massage therapist working across a client's back during a restorative treatment",
    treatments: [
      {
        slug: "registered-massage-therapy",
        name: "Registered Massage Therapy — RMT",
        shortDescription:
          "Therapeutic massage tailored to tension, recovery and everyday wellbeing.",
        treatment:
          "Registered Massage Therapy is hands-on treatment of the body's soft tissue. Your session begins with a short intake so pressure, focus areas and technique can be adapted to what you are dealing with — whether that is desk-related tension, training recovery or simply the need to switch off.",
        benefits: [
          "Pressure and focus adapted to you rather than a fixed routine",
          "Can support relief from everyday muscular tension",
          "A quiet, unhurried environment designed for recovery",
        ],
        process:
          "A short intake and discussion of focus areas and pressure, the treatment itself in a private room, then any suggestions for care between visits.",
      },
    ],
  },
];

export const categoryBySlug = (slug: string) =>
  serviceCategories.find((c) => c.slug === slug);

/** Navigation shape — kept here so a future multi-page build reuses the same source. */
export const serviceNavItems = serviceCategories.map((c) => ({
  slug: c.slug,
  name: c.name,
  index: c.index,
}));
