export const siteConfig = {
  brand: {
    name: "BUNÉ",
    tagline: "Burger & Specialty Coffee",
    description:
      "برجر مصنوع طازة يوميًا، وقهوة مختصة بنحمّصها بحب. تجربة واحدة، طعمين.",
  },
  contact: {
    whatsapp: "201234567890", // بدون + أو أصفار زيادة
    instagram: "https://instagram.com/bune.eg",
    phone: "+20 123 456 7890",
  },
  hours: [
    { day: "السبت - الخميس", time: "12:00 ظ - 12:00 م" },
    { day: "الجمعة", time: "2:00 ظ - 1:00 ص" },
  ],
  location: {
    address: "شارع الكورنيش، سيدي بشر، الإسكندرية",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK_HERE",
    directionsUrl: "https://maps.google.com/?q=BUNÉ+Alexandria",
  },
  hero: {
    image: "/images/hero/main.jpg",
    headline: "طعم بيتكلم لوحده",
    subheadline: "برجر جوسي، وقهوة بتستاهل الوقفة",
  },
  about: {
    image: "/images/about/story.jpg",
    eyebrow: "الحكاية",
    heading: "طعمين، مطبخ واحد، شغف واحد",
    paragraph:
      "بدأنا BUNÉ من فكرة بسيطة: البرجر مش لازم يكون عادي، والقهوة مش لازم تكون سريعة وخلاص. كل حاجة بنعملها بإيدينا يوميًا — من تتبيلة اللحمة لتحميص حبوب القهوة — عشان كل زيارة تحسّي فيها إنك جربت حاجة اتعملت بجد، مش بس اتقدّمت.",
    stats: [
      { value: "٥+", label: "سنين خبرة" },
      { value: "١٠٠٪", label: "طازة يوميًا" },
      { value: "٢", label: "قوائم في مكان واحد" },
    ],
  },
  social: {
    facebook: "https://facebook.com/bune.eg",
  },
  footer: {
    quickLinks: [
      { label: "الرئيسية", href: "#hero" },
      { label: "عن بونيه", href: "#about" },
      { label: "المنيو", href: "#menu" },
      { label: "الموقع", href: "#location" },
    ],
  },
};

export type SiteConfig = typeof siteConfig;