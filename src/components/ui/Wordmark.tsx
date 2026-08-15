import Image from "next/image";

type Props = {
  className?: string;
  /** Renders the wordmark in ivory for use on dark backgrounds. */
  invert?: boolean;
  priority?: boolean;
};

/** The genuine Lioréa wordmark, taken from liorealounge.ca. */
export default function Wordmark({
  className = "h-6 w-auto",
  invert = false,
  priority = false,
}: Props) {
  return (
    <Image
      src="/images/brand/liorea-wordmark.png"
      alt="Lioréa Lounge"
      width={615}
      height={133}
      priority={priority}
      className={`${className} ${invert ? "brightness-0 invert" : ""}`}
    />
  );
}
