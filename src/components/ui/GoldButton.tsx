import { site } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const pad = {
  sm: "px-5 py-2.5",
  md: "px-7 py-3.5",
  lg: "px-9 py-4.5",
};

/**
 * The gold-gradient pill from the reference. Booking is the page's primary
 * conversion, so it is the only action that gets this treatment.
 */
export default function GoldButton({
  children = "Book Appointment",
  className = "",
  size = "md",
}: Props) {
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-gold label inline-flex items-center justify-center rounded-full ${pad[size]} ${className}`}
    >
      {children}
    </a>
  );
}
