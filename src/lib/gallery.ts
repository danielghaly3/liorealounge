/**
 * Homepage gallery. Deliberately weighted towards skin, MedSpa, laser and
 * wellness so the page does not read as a hair salon.
 *
 * The grid is a *closed* mosaic — every cell of the rectangle is filled, so the
 * block is flush along the top and bottom edges rather than ending ragged like
 * a masonry column layout.
 *
 *   Mobile   2 cols × 6 rows   item 1 spans 2 × 2, the other eight fill the rest
 *   Desktop  4 cols × 3 rows   three tall tiles + six single cells = 12 cells
 *
 * Swap a `src` to change the picture; the cell it occupies is unaffected, since
 * every tile is cropped with `object-cover`. Reordering means updating `cell`.
 */
export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  /** Explicit grid placement. Keeps the mosaic a closed rectangle. */
  cell: string;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery/skin-macro.jpg",
    alt: "A close editorial portrait detail showing clear, healthy skin",
    caption: "Skin & Facials",
    cell: "col-span-2 row-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-2",
  },
  {
    src: "/images/gallery/liorea-interior.jpg",
    alt: "The Lioréa Lounge interior with styling stations, mirrors and warm lighting",
    caption: "The Lounge",
    cell: "lg:col-start-2 lg:row-start-1",
  },
  {
    src: "/images/gallery/laser-treatment.jpg",
    alt: "A laser hair removal handpiece being passed over a client's forearm",
    caption: "Laser & Hair Removal",
    cell: "lg:col-start-3 lg:row-start-1 lg:row-span-2",
  },
  {
    src: "/images/gallery/facial-mask.jpg",
    alt: "An esthetician applying a treatment mask to a client resting on a treatment bed",
    caption: "Advanced Facials",
    cell: "lg:col-start-4 lg:row-start-1",
  },
  {
    src: "/images/gallery/skincare-tools.jpg",
    alt: "A rose quartz facial roller and gua sha tool resting on a marble surface",
    caption: "Facial Massage",
    cell: "lg:col-start-2 lg:row-start-2",
  },
  {
    src: "/images/gallery/treatment-room.jpg",
    alt: "A bright, calm treatment room during a skin treatment",
    caption: "Skin Rejuvenation",
    cell: "lg:col-start-4 lg:row-start-2 lg:row-span-2",
  },
  {
    src: "/images/gallery/hair-detail.jpg",
    alt: "A stylist's hand resting on long, freshly styled hair",
    caption: "Hair & Styling",
    cell: "lg:col-start-1 lg:row-start-3",
  },
  {
    src: "/images/gallery/wellness-massage.jpg",
    alt: "A therapist performing a restorative neck and shoulder massage",
    caption: "Massage & Body Work",
    cell: "lg:col-start-2 lg:row-start-3",
  },
  {
    src: "/images/gallery/hair-colour.jpg",
    alt: "A colourist applying hair colour section by section",
    caption: "Hair Colour",
    cell: "lg:col-start-3 lg:row-start-3",
  },
];
