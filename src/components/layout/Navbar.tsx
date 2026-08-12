"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "عن بونيه", href: "#about" },
  { label: "الأكثر طلبًا", href: "#best-sellers" },
  { label: "المنيو", href: "#menu" },
  { label: "آراء العملاء", href: "#reviews" },
  { label: "الموقع", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-bune-charcoal/90 backdrop-blur-md border-bune-cream/10 shadow-2xl py-3.5"
          : "bg-bune-charcoal/40 backdrop-blur-md border-bune-cream/5 shadow-lg py-5"
      )}
    >
      <nav className="container flex items-center justify-between">
        <a
          href="#hero"
          className="font-display text-2xl md:text-3xl font-bold tracking-tight text-bune-cream hover:text-bune-ember transition-colors duration-300 cursor-pointer"
        >
          {siteConfig.brand.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 font-body text-base font-medium">
          {navLinks.map((link) => (
            <li key={link.href} className="relative group">
              <a
                href={link.href}
                className="text-bune-cream/90 group-hover:text-bune-gold transition-colors py-1 inline-block cursor-pointer"
              >
                {link.label}
              </a>
              <span className="absolute bottom-0 right-0 h-[2px] w-0 bg-bune-gold group-hover:w-full transition-all duration-300 ease-out" />
            </li>
          ))}
        </ul>

        <motion.a
          href={`https://wa.me/${siteConfig.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="hidden md:inline-flex items-center gap-2 bg-bune-ember text-bune-cream px-6 py-2.5 rounded-full text-base font-semibold hover:bg-bune-ember/90 transition-colors cursor-pointer shadow-md"
        >
          <MessageCircle size={18} />
          احجز طاولة
        </motion.a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-bune-cream cursor-pointer p-1"
          onClick={() => setOpen(!open)}
          aria-label="فتح القائمة"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                <X size={28} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                <Menu size={28} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-bune-charcoal/95 backdrop-blur-md border-t border-bune-cream/10"
          >
            <ul className="container flex flex-col gap-4 py-6 font-body">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block text-xl text-bune-cream/90 hover:text-bune-gold cursor-pointer font-medium"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-bune-ember text-bune-cream px-5 py-3 rounded-full text-base font-semibold mt-2 cursor-pointer"
              >
                <MessageCircle size={18} />
                احجز طاولة
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}