import { MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import FadeIn from "@/components/ui/FadeIn";

export default function Location() {
  const { location } = siteConfig;

  return (
    <section id="location" className="py-24 md:py-32 bg-bune-espresso/20">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <FadeIn>
          <span className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4">
            الموقع
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mb-6">
            زورونا في أي وقت
          </h2>
          <div className="flex items-start gap-3 mb-8">
            <MapPin className="text-bune-ember shrink-0 mt-1" size={20} />
            <p className="font-body text-bune-cream/75 text-lg leading-relaxed">
              {location.address}
            </p>
          </div>
          <a
            href={location.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-bune-ember px-6 py-3 rounded-full font-semibold text-sm hover:bg-bune-ember/90 transition-colors"
          >
            <Navigation size={16} />
            احصل على الاتجاهات
          </a>
        </FadeIn>

        <FadeIn delay={0.15} className="relative aspect-video rounded-2xl overflow-hidden shadow-premium">
          <iframe
            src={location.mapEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="موقع BUNÉ"
          />
        </FadeIn>
      </div>
    </section>
  );
}