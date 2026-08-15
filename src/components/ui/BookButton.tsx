import { site } from "@/lib/site";

type Tone = "ink" | "ivory" | "outline-ivory" | "outline-ink" | "champagne";

const tones: Record<Tone, string> = {
  ink: "bg-ink text-ivory border-ink hover:bg-champagne hover:border-champagne",
  ivory:
    "bg-ivory text-ink border-ivory hover:bg-champagne hover:border-champagne hover:text-ivory",
  champagne:
    "bg-champagne text-ivory border-champagne hover:bg-ink hover:border-ink",
  "outline-ivory":
    "border-ivory/45 text-ivory hover:bg-ivory hover:text-ink hover:border-ivory",
  "outline-ink":
    "border-ink/25 text-ink hover:bg-ink hover:text-ivory hover:border-ink",
};

type Props = {
  children?: React.ReactNode;
  tone?: Tone;
  className?: string;
  size?: "sm" | "md";
};

/** Every booking entry point on the page routes through this component. */
export default function BookButton({
  children = "Book Your Appointment",
  tone = "ink",
  className = "",
  size = "md",
}: Props) {
  const pad = size === "sm" ? "px-6 py-3" : "px-8 py-4";
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`label inline-flex items-center justify-center border ${pad} transition-colors duration-500 ${tones[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
