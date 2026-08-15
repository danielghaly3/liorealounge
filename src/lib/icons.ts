import { Flower2, Hand, HeartPulse, Scissors, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Thin line-art icon per service category, kept out of the data file so the
 * service content stays framework-agnostic.
 */
export const categoryIcons: Record<string, LucideIcon> = {
  "hair-styling": Scissors,
  "skin-facials": Flower2,
  "laser-hair-removal": Zap,
  "medical-aesthetics": HeartPulse,
  "massage-body-work": Hand,
};
