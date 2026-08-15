import { Compass, Gem, Layers, Sparkles } from "lucide-react";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";

const pillars = [
  {
    index: "01",
    title: "Personalized",
    copy: "Every experience begins with understanding your goals — before anything is recommended.",
    Icon: Compass,
  },
  {
    index: "02",
    title: "Specialized",
    copy: "Beauty, aesthetics, skin and wellness expertise brought together under one team.",
    Icon: Gem,
  },
  {
    index: "03",
    title: "Elevated",
    copy: "A refined environment where service, cleanliness and attention to detail matter.",
    Icon: Sparkles,
  },
  {
    index: "04",
    title: "Seamless",
    copy: "Multiple beauty and wellness services available in a single destination.",
    Icon: Layers,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-ivory pb-24 sm:pb-32 lg:pb-40">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Why Lioréa</Eyebrow>
              <h2 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[1.06] text-ink">
                The Lioréa Standard
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ index, title, copy, Icon }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="card-soft h-full rounded-[var(--radius-tile)] p-7">
                <div className="flex items-center justify-between">
                  <Icon
                    aria-hidden
                    strokeWidth={1}
                    className="h-7 w-7 text-champagne"
                  />
                  <span className="label text-champagne/50">{index}</span>
                </div>
                <h3 className="mt-7 font-display text-3xl font-light text-ink">
                  {title}
                </h3>
                <p className="mt-4 max-w-xs text-sm leading-[1.8] text-muted">
                  {copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
