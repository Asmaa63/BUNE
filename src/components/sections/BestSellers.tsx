import Image from "next/image";
import { bestSellers } from "@/data/bestSellers";
import FadeIn from "@/components/ui/FadeIn";

const tagStyles: Record<string, string> = {
  Burger: "bg-bune-ember/15 text-bune-ember",
  Coffee: "bg-bune-gold/15 text-bune-gold",
  Dessert: "bg-bune-cream/15 text-bune-cream",
};

export default function BestSellers() {
  return (
    <section id="best-sellers" className="py-24 md:py-32 bg-bune-espresso/20">
      <div className="container">
        <FadeIn className="max-w-xl mb-14">
          <span className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4">
            الأكثر طلبًا
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.15]">
            اللي عملاؤنا مش بيسيبوه
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.08}>
              <div className="group relative rounded-2xl overflow-hidden bg-bune-charcoal shadow-premium">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span
                    className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${tagStyles[item.tag]}`}
                  >
                    {item.tag}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold mb-1.5">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-bune-cream/60 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <span className="font-body text-bune-gold font-semibold">
                    {item.price}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}