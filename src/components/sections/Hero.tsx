"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { MessageCircle } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-bune-charcoal"
    >
      {/* خلفية الصورة مع Parallax خفيف */}
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <Image
          src={siteConfig.hero.image}
          alt={siteConfig.brand.name}
          fill
          priority
          className="object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bune-charcoal via-bune-charcoal/70 to-bune-charcoal/30" />
      </motion.div>

      <div className="container relative z-10 pt-24">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block font-body text-sm tracking-[0.25em] uppercase text-bune-gold mb-4"
        >
          {siteConfig.brand.tagline}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative inline-block font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] max-w-2xl"
        >
          {siteConfig.hero.headline}
          {/* الخط المتعرج المرسوم بنفسه تحت العنوان */}
          <svg
            viewBox="0 0 400 20"
            className="absolute -bottom-3 right-0 w-2/3 h-4"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M2,12 C60,2 100,18 160,8 C220,-2 260,16 320,6 C350,1 370,10 398,8"
              fill="none"
              stroke="#E8552E"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: "easeInOut" }}
            />
          </svg>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-body text-lg text-bune-cream/80 mt-8 max-w-md"
        >
          {siteConfig.hero.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center gap-4 mt-10"
        >
          <motion.a
            href={`https://wa.me/${siteConfig.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 bg-bune-ember px-7 py-3.5 rounded-full font-semibold hover:bg-bune-ember/90 transition-colors"
          >
            <MessageCircle size={18} />
            اطلب على واتساب
          </motion.a>
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 border border-bune-cream/30 px-7 py-3.5 rounded-full font-semibold hover:border-bune-gold hover:text-bune-gold transition-colors"
          >
            شوف المنيو
          </motion.a>
        </motion.div>
      </div>

      {/* مؤشر Scroll خفيف تحت */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 inset-x-0 flex justify-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-bune-cream/30 flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-bune-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}