export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  {
    id: "r1",
    name: "مريم صلاح",
    rating: 5,
    text: "البرجر فعلاً حاجة تانية، والقهوة مستوى كافيهات مختصة. مكان بنرجعله كل أسبوع.",
  },
  {
    id: "r2",
    name: "أحمد فتحي",
    rating: 5,
    text: "أول مرة ألاقي برجر وقهوة مختصة في نفس المكان بالجودة دي. التقديم سريع والطعم ثابت.",
  },
  {
    id: "r3",
    name: "نور الهدى",
    rating: 4,
    text: "الأجواء حلوة والفريق متعامل بذوق. البسبوسة إسبريسو حاجة لازم تجربوها.",
  },
];