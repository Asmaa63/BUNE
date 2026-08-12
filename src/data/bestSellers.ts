export type BestSellerTag = "Burger" | "Coffee" | "Dessert";

export interface BestSellerItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  tag: BestSellerTag;
}

export const bestSellers: BestSellerItem[] = [
  {
    id: "item-1",
    name: "بونيه سيجنتشر برجر",
    description: "لحمة أنجوس، جبنة شيدر مدخنة، صوص البيت الخاص",
    price: "٢٤٠ ج.م",
    image: "/images/best-sellers/item-1.jpg",
    tag: "Burger",
  },
  {
    id: "item-2",
    name: "سبانيش لاتيه",
    description: "إسبريسو مزدوج مع حليب مكثف وحبوب مختارة بعناية",
    price: "٩٥ ج.م",
    image: "/images/best-sellers/item-2.jpg",
    tag: "Coffee",
  },
  {
    id: "item-3",
    name: "سموكي بي بي كيو برجر",
    description: "صوص باربكيو مدخن، بصل مكرمل، بيكون مقرمش",
    price: "٢٦٠ ج.م",
    image: "/images/best-sellers/item-3.jpg",
    tag: "Burger",
  },
  {
    id: "item-4",
    name: "بسبوسة إسبريسو",
    description: "حلاوة بيتية بلمسة قهوة، تقدّم دافية",
    price: "٧٥ ج.م",
    image: "/images/best-sellers/item-4.jpg",
    tag: "Dessert",
  },
];