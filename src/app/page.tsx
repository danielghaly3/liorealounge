import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import ServicesOverview from "@/components/ServicesOverview";
import MedSpaFeature from "@/components/MedSpaFeature";
import TreatmentExplorer from "@/components/TreatmentExplorer";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import BookingCTA from "@/components/BookingCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SideRail from "@/components/SideRail";
import { site } from "@/lib/site";
import { serviceCategories } from "@/lib/services";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.name,
  description:
    "A full-service MedSpa and salon in Brampton offering advanced skin treatments, medical aesthetics, laser, hair services, massage and wellness care.",
  url: "https://liorealounge.ca",
  telephone: site.phone,
  email: site.email,
  image: "https://liorealounge.ca/images/hero/hero-facial-treatment.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "10:00",
    closes: "20:00",
  },
  sameAs: [site.social.instagram, site.social.facebook],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: serviceCategories.map((category) => ({
      "@type": "OfferCatalog",
      name: category.name,
      itemListElement: category.treatments.map((treatment) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: treatment.name },
      })),
    })),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, author-controlled structured data.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a
        href="#top"
        className="label sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-60 focus:border focus:border-ink focus:bg-ivory focus:px-5 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>

      <Header />
      <SideRail />

      <main>
        <Hero />
        <Intro />
        <ServicesOverview />
        <MedSpaFeature />
        <TreatmentExplorer />
        <About />
        <Experience />
        <Gallery />
        <Testimonials />
        <BookingCTA />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
