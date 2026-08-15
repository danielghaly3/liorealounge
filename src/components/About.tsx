import Image from "next/image";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./ui/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="glow-warm relative overflow-hidden bg-ivory py-24 sm:py-32 lg:py-40"
    >
      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Imagery */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-frame)] shadow-[0_50px_90px_-60px_rgba(23,23,21,0.85)] lg:aspect-3/4">
                <Image
                  src="/images/sections/about-interior.jpg"
                  alt="The Lioréa Lounge interior, with soft lighting, mirrors and warm neutral finishes"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Circular detail with a gold arc, offset for editorial rhythm. */}
              <div className="relative -mt-14 ml-auto aspect-square w-2/5 sm:-mt-20 sm:w-1/3 lg:absolute lg:-right-12 lg:bottom-[-3rem] lg:mt-0 lg:w-[44%]">
                <div
                  aria-hidden
                  className="arc-gold absolute -inset-2.5 rounded-full sm:-inset-3"
                />
                <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-ivory">
                  <Image
                    src="/images/sections/about-detail.jpg"
                    alt="A warm detail of the Lioréa treatment area, with folded towels and soft lighting"
                    fill
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={120}>
              <Eyebrow>About Lioréa</Eyebrow>

              <h2 className="mt-8 font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.04] font-light text-ink">
                Created for beauty
                <span className="text-gold italic"> in every form.</span>
              </h2>

              <div className="mt-8 flex flex-col gap-6 text-base leading-[1.85] text-muted sm:text-lg">
                <p>
                  Lioréa Lounge was founded to redefine what a salon visit can
                  be — a destination where personalized beauty, advanced care
                  and genuine hospitality sit in the same room.
                </p>
                <p className="sm:text-base">
                  From precision hair artistry through to skin, aesthetics and
                  wellness, every service begins with a consultation and is
                  shaped around what you actually want. We believe individual
                  style deserves to be worked with rather than corrected, and we
                  welcome clients of every age, gender, background and identity
                  — including neurodiverse and non-binary guests.
                </p>
                <p className="sm:text-base">
                  Located on Mayfield Road in Brampton, the space was built for
                  people who value both their time and the details.
                </p>
              </div>

              <dl className="card-soft mt-12 grid grid-cols-2 gap-x-8 gap-y-8 rounded-[var(--radius-tile)] p-7">
                <div>
                  <dt className="label text-champagne">Established</dt>
                  <dd className="mt-2 font-display text-2xl font-light text-ink">
                    Brampton, ON
                  </dd>
                </div>
                <div>
                  <dt className="label text-champagne">Approach</dt>
                  <dd className="mt-2 font-display text-2xl font-light text-ink">
                    Consultation-led
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
