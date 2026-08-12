export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  size: "square" | "tall";
}

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/images/gallery/gallery-1.jpg", alt: "أجواء بونيه", size: "tall" },
  { id: "g2", src: "/images/gallery/gallery-2.jpg", alt: "تحضير القهوة", size: "square" },
  { id: "g3", src: "/images/gallery/gallery-3.jpg", alt: "برجر طازة", size: "square" },
  { id: "g4", src: "/images/gallery/gallery-4.jpg", alt: "تفاصيل المكان", size: "tall" },
  { id: "g5", src: "/images/gallery/gallery-5.jpg", alt: "زبائن بونيه", size: "square" },
  { id: "g6", src: "/images/gallery/gallery-6.jpg", alt: "قهوة مختصة", size: "square" },
];