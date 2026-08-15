type Props = {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Letterspaced section label preceded by a short hairline rule. */
export default function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: Props) {
  const color = tone === "dark" ? "text-champagne" : "text-champagne-pale";
  const rule = tone === "dark" ? "bg-champagne/50" : "bg-champagne-pale/50";
  return (
    <p className={`label flex items-center gap-3 ${color} ${className}`}>
      <span aria-hidden className={`h-px w-8 shrink-0 ${rule}`} />
      <span>{children}</span>
    </p>
  );
}
