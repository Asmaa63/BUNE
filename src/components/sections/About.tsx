import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import FadeIn from "@/components/ui/FadeIn";

export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="py-24 md:py-32 bg-bune-charcoal">
      <div className="container grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <FadeIn className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-premium order-2 md:order-1">
          <Image
            src={about.image}
            alt={about.heading}
            fill
            className="object-cover"
          />
        </FadeIn>

        <div className="order-1 md:order-2">
          <FadeIn>
            <span className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4">
              {about.eyebrow}
            </span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mb-6">
              {about.heading}
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="font-body text-bune-cream/75 text-lg leading-relaxed max-w-lg">
              {about.paragraph}
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="flex flex-wrap gap-10 mt-10">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl md:text-4xl font-bold text-bune-ember">
                  {stat.value}
                </div>
                <div className="font-body text-sm text-bune-cream/60 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}