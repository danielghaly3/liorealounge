import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const title = "Lioréa Lounge | MedSpa, Aesthetics, Hair & Wellness in Brampton";
const description =
  "Lioréa Lounge is a full-service MedSpa and salon in Brampton offering advanced skin treatments, medical aesthetics, laser, hair services, massage and wellness care.";

export const metadata: Metadata = {
  metadataBase: new URL("https://liorealounge.ca"),
  title,
  description,
  applicationName: "Lioréa Lounge",
  keywords: [
    "MedSpa Brampton",
    "medical aesthetics Brampton",
    "laser hair removal Brampton",
    "advanced facials Brampton",
    "hair salon Brampton",
    "registered massage therapy Brampton",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://liorealounge.ca",
    siteName: "Lioréa Lounge",
    title,
    description,
    images: [
      {
        url: "/images/hero/hero-facial-treatment.jpg",
        width: 1200,
        height: 800,
        alt: "A facial treatment in progress at Lioréa Lounge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero/hero-facial-treatment.jpg"],
  },
  icons: {
    icon: "/images/brand/liorea-wordmark.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-CA"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
