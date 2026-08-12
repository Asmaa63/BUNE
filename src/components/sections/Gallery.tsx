import Image from "next/image";
import { galleryImages } from "@/data/gallery";
import FadeIn from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-bune-espresso/20">
      <div className="container">
        <FadeIn className="max-w-xl mb-14">
          <span className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4">
            من جوه بونيه
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.15]">
            لحظات بنفس طعم الأكل
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <FadeIn
              key={img.id}
              delay={i * 0.06}
              className={cn(
                "relative rounded-xl overflow-hidden group",
                img.size === "tall" ? "row-span-2 aspect-[3/4]" : "aspect-square"
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-bune-charcoal/0 group-hover:bg-bune-charcoal/20 transition-colors duration-500" />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}