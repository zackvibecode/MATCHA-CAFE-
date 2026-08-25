export type MenuItem = {
  name: string;
  price: string;
  desc?: string;
  tag?: string;
};

export type MenuCategory = "MATCHA" | "COFFEE" | "DESSERT";

export const BEST_SELLERS: (MenuItem & { id: string })[] = [
  {
    id: "classic-latte",
    name: "Classic Matcha Latte",
    desc: "Smooth ceremonial-style matcha with fresh milk.",
    price: "RM12.90",
    tag: "Best Seller",
  },
  {
    id: "strawberry-latte",
    name: "Strawberry Matcha Latte",
    desc: "Fresh strawberry puree layered with creamy matcha.",
    price: "RM15.90",
    tag: "Crowd Favourite",
  },
  {
    id: "matcha-cloud",
    name: "Matcha Cloud",
    desc: "Premium matcha topped with soft creamy foam.",
    price: "RM14.90",
  },
  {
    id: "dirty-matcha",
    name: "Dirty Matcha",
    desc: "Matcha latte finished with a shot of espresso.",
    price: "RM15.90",
    tag: "Must Try",
  },
  {
    id: "coconut-matcha",
    name: "Coconut Matcha",
    desc: "Refreshing matcha mixed with coconut milk.",
    price: "RM14.90",
  },
  {
    id: "yuzu-sparkling",
    name: "Matcha Yuzu Sparkling",
    desc: "Refreshing yuzu soda with premium matcha.",
    price: "RM13.90",
  },
];

export const FULL_MENU: Record<MenuCategory, MenuItem[]> = {
  MATCHA: [
    { name: "Classic Matcha", price: "RM9.90" },
    { name: "Matcha Latte", price: "RM12.90" },
    { name: "Matcha Oat Latte", price: "RM14.90" },
    { name: "Strawberry Matcha", price: "RM15.90" },
    { name: "Dirty Matcha", price: "RM15.90" },
    { name: "Coconut Matcha", price: "RM14.90" },
  ],
  COFFEE: [
    { name: "Americano", price: "RM8.90" },
    { name: "Cafe Latte", price: "RM11.90" },
    { name: "Caramel Latte", price: "RM13.90" },
    { name: "Mocha", price: "RM13.90" },
  ],
  DESSERT: [
    { name: "Matcha Tiramisu", price: "RM16.90" },
    { name: "Matcha Cheesecake", price: "RM15.90" },
    { name: "Matcha Croissant", price: "RM11.90" },
    { name: "Matcha Soft Serve", price: "RM9.90" },
  ],
};

export const FEATURES = [
  {
    title: "Premium Matcha",
    desc: "Carefully selected matcha with smooth flavour and vibrant colour.",
    icon: "leaf",
  },
  {
    title: "Freshly Prepared",
    desc: "Every cup is prepared fresh when you order.",
    icon: "whisk",
  },
  {
    title: "Adjustable Sweetness",
    desc: "Choose your preferred sweetness level.",
    icon: "gauge",
  },
  {
    title: "Made For Everyone",
    desc: "Milk and plant-based options available.",
    icon: "cup",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Probably one of the smoothest matcha lattes I've tried. Not too sweet and really creamy.",
    name: "Aina",
  },
  {
    quote: "Love the strawberry matcha. The cafe atmosphere is super relaxing too.",
    name: "Sarah",
  },
  {
    quote: "Good matcha, nice interior and friendly staff. Definitely coming again.",
    name: "Amir",
  },
] as const;

export const GALLERY = [
  { label: "Matcha Latte", cat: "Drinks" },
  { label: "Strawberry Matcha", cat: "Drinks" },
  { label: "Matcha Dessert", cat: "Desserts" },
  { label: "Cafe Interior", cat: "Space" },
  { label: "Matcha Preparation", cat: "Craft" },
  { label: "Good Moments", cat: "People" },
] as const;
