import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import FadeIn from "@/components/ui/FadeIn";

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-bune-charcoal">
      <div className="container">
        <FadeIn className="max-w-xl mb-14">
          <span className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4">
            آراء عملائنا
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.15]">
            كلامهم مش كلامنا
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <FadeIn key={review.id} delay={i * 0.1}>
              <div className="h-full flex flex-col bg-bune-espresso/20 rounded-2xl p-7 border border-bune-cream/10">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      className={
                        idx < review.rating
                          ? "fill-bune-gold text-bune-gold"
                          : "text-bune-cream/20"
                      }
                    />
                  ))}
                </div>
                <p className="font-body text-bune-cream/80 leading-relaxed flex-1">
                  &quot{review.text}&quot
                </p>
                <span className="font-display font-semibold mt-5">
                  {review.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}