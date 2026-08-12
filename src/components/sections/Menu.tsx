"use client";

import { useState } from "react";
import { menuItems, type MenuCategory } from "@/data/menu";
import FadeIn from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

const categories: { label: string; value: MenuCategory | "All" }[] = [
  { label: "الكل", value: "All" },
  { label: "برجر", value: "Burger" },
  { label: "قهوة", value: "Coffee" },
  { label: "حلويات", value: "Dessert" },
];

export default function Menu() {
  const [active, setActive] = useState<MenuCategory | "All">("All");

  const filtered =
    active === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <section id="menu" className="py-24 md:py-32 bg-bune-charcoal">
      <div className="container">
        <FadeIn className="max-w-xl mb-10">
          <span className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4">
            المنيو
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.15]">
            نبذة من اللي عندنا
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold font-body transition-colors border",
                active === cat.value
                  ? "bg-bune-ember border-bune-ember text-bune-cream"
                  : "border-bune-cream/20 text-bune-cream/70 hover:border-bune-gold hover:text-bune-gold"
              )}
            >
              {cat.label}
            </button>
          ))}
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
          {filtered.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.05}>
              <div className="flex items-start justify-between gap-4 py-4 border-b border-bune-cream/10">
                <div>
                  <h3 className="font-display text-lg font-semibold mb-1">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-bune-cream/55 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="font-body text-bune-gold font-semibold whitespace-nowrap shrink-0">
                  {item.price}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2} className="mt-12">
          <a
            href="#location"
            className="inline-flex items-center gap-2 text-bune-cream/70 hover:text-bune-gold transition-colors font-body text-sm underline underline-offset-4"
          >
            شوف المنيو الكامل داخل الفرع
          </a>
        </FadeIn>
      </div>
    </section>
  );
}