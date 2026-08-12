export type MenuCategory = "Burger" | "Coffee" | "Dessert";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
}

export const menuItems: MenuItem[] = [
  {
    id: "m1",
    name: "كلاسيك تشيز برجر",
    description: "لحمة بقري، جبنة شيدر، خس، طماطم، صوص البيت",
    price: "١٩٠ ج.م",
    category: "Burger",
  },
  {
    id: "m2",
    name: "دبل باتي برجر",
    description: "طبقتين لحمة، جبنة مزدوجة، بصل مقرمش",
    price: "٢٨٠ ج.م",
    category: "Burger",
  },
  {
    id: "m3",
    name: "موكا آيسد",
    description: "إسبريسو، شوكولاتة، حليب بارد، كريمة خفيفة",
    price: "١٠٥ ج.م",
    category: "Coffee",
  },
  {
    id: "m4",
    name: "أمريكانو",
    description: "إسبريسو مزدوج مع مياه ساخنة، نقي ومركّز",
    price: "٧٠ ج.م",
    category: "Coffee",
  },
  {
    id: "m5",
    name: "تشيز كيك عسل",
    description: "قاعدة بسكويت، طبقة جبنة كريمية، لمسة عسل",
    price: "٩٠ ج.م",
    category: "Dessert",
  },
  {
    id: "m6",
    name: "كوكيز دبل شوكولاتة",
    description: "طازة يوميًا، حواف مقرمشة وقلب طري",
    price: "٥٥ ج.م",
    category: "Dessert",
  },
];