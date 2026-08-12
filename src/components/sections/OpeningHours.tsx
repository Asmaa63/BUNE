import { Clock } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import FadeIn from "@/components/ui/FadeIn";

export default function OpeningHours() {
  return (
    <section id="hours" className="py-24 md:py-32 bg-bune-charcoal">
      <div className="container max-w-2xl text-center">
        <FadeIn>
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-bune-ember/15 mb-6">
            <Clock className="text-bune-ember" size={24} />
          </div>
          <span className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4">
            مواعيد العمل
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mb-10">
            متفضلين طول الأسبوع
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} className="divide-y divide-bune-cream/10">
          {siteConfig.hours.map((h) => (
            <div
              key={h.day}
              className="flex items-center justify-between py-4 font-body"
            >
              <span className="text-bune-cream/80">{h.day}</span>
              <span className="font-semibold text-bune-gold">{h.time}</span>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}