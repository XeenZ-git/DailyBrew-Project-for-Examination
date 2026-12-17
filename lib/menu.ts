export type Category = "espresso" | "milk" | "cold" | "bakery";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number; // in tenge (KZT)
  description: string;
  ingredients: string[];
  image: string;
  alt: string;
  badge?: "Popular" | "New" | "Vegan option";
  calories: number;
}

export interface Offer {
  id: string;
  title: string;
  text: string;
  tag: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "espresso", label: "Espresso" },
  { id: "milk", label: "Milk coffee" },
  { id: "cold", label: "Cold drinks" },
  { id: "bakery", label: "Bakery" },
];

export const menuItems: MenuItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    category: "espresso",
    price: 900,
    description: "A short, intense shot with a thick golden crema.",
    ingredients: ["Arabica blend", "Filtered water"],
    image: "/images/espresso.svg",
    alt: "Small white cup of espresso with golden crema on a saucer",
    calories: 5,
  },
  {
    id: "doppio",
    name: "Doppio",
    category: "espresso",
    price: 1200,
    description: "Two espresso shots for a strong and rich start of the day.",
    ingredients: ["Arabica blend (double)", "Filtered water"],
    image: "/images/doppio.svg",
    alt: "White cup with a double espresso and a thin layer of crema",
    calories: 10,
  },
  {
    id: "americano",
    name: "Americano",
    category: "espresso",
    price: 1100,
    description: "Espresso with hot water. Light, clean and easy to drink.",
    ingredients: ["Arabica blend", "Hot filtered water"],
    image: "/images/americano.svg",
    alt: "Large cup of black americano with steam rising from it",
    calories: 10,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "milk",
    price: 1500,
    description: "Equal parts espresso, steamed milk and soft milk foam.",
    ingredients: ["Arabica blend", "Whole milk", "Milk foam"],
    image: "/images/cappuccino.svg",
    alt: "Cappuccino with a brown heart drawn in the milk foam",
    badge: "Popular",
    calories: 120,
  },
  {
    id: "flat-white",
    name: "Flat White",
    category: "milk",
    price: 1600,
    description: "A double shot with silky microfoam and a smooth finish.",
    ingredients: ["Arabica blend (double)", "Whole milk"],
    image: "/images/flat-white.svg",
    alt: "Flat white in a wide cup with a smooth round white centre",
    calories: 130,
  },
  {
    id: "latte",
    name: "Caramel Latte",
    category: "milk",
    price: 1700,
    description: "Gentle milk coffee with house caramel syrup and latte art.",
    ingredients: ["Arabica blend", "Whole milk", "Caramel syrup"],
    image: "/images/latte.svg",
    alt: "Tall latte cup with a white leaf pattern on top",
    badge: "Popular",
    calories: 210,
  },
  {
    id: "mocha",
    name: "Dark Mocha",
    category: "milk",
    price: 1800,
    description: "Espresso, steamed milk and dark chocolate with a cocoa swirl.",
    ingredients: ["Arabica blend", "Milk", "Dark chocolate sauce", "Cocoa"],
    image: "/images/mocha.svg",
    alt: "Dark mocha with cream swirls on a brown drink",
    calories: 260,
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    category: "cold",
    price: 1700,
    description: "Cold milk, ice and a fresh espresso shot. Ideal for summer.",
    ingredients: ["Arabica blend", "Cold milk", "Ice"],
    image: "/images/iced-latte.svg",
    alt: "Tall glass of iced latte with ice cubes and a red straw",
    calories: 150,
    badge: "Vegan option",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    category: "cold",
    price: 1800,
    description: "Coffee brewed slowly in cold water for 16 hours. Smooth and sweet.",
    ingredients: ["Coarse ground coffee", "Cold water", "Ice"],
    image: "/images/cold-brew.svg",
    alt: "Glass of dark cold brew coffee with ice and a yellow straw",
    badge: "New",
    calories: 10,
  },
  {
    id: "espresso-tonic",
    name: "Espresso Tonic",
    category: "cold",
    price: 1900,
    description: "Sparkling tonic with espresso and a slice of lemon.",
    ingredients: ["Arabica blend", "Tonic water", "Lemon", "Ice"],
    image: "/images/espresso-tonic.svg",
    alt: "Glass of espresso tonic with ice and a lemon slice on the rim",
    badge: "New",
    calories: 60,
  },
  {
    id: "croissant",
    name: "Butter Croissant",
    category: "bakery",
    price: 1300,
    description: "Baked every morning. Crispy outside and soft inside.",
    ingredients: ["Wheat flour", "Butter", "Milk", "Yeast", "Salt"],
    image: "/images/croissant.svg",
    alt: "Golden butter croissant with visible layers",
    calories: 280,
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    category: "bakery",
    price: 1500,
    description: "Warm roll with cinnamon sugar and light cream glaze.",
    ingredients: ["Wheat flour", "Cinnamon", "Brown sugar", "Cream cheese glaze"],
    image: "/images/cinnamon-roll.svg",
    alt: "Cinnamon roll with a spiral shape and white glaze",
    badge: "Popular",
    calories: 340,
  },
  {
    id: "cheesecake",
    name: "New York Cheesecake",
    category: "bakery",
    price: 2100,
    description: "Creamy cheesecake on a biscuit base with cherry topping.",
    ingredients: ["Cream cheese", "Eggs", "Biscuit base", "Butter", "Cherries"],
    image: "/images/cheesecake.svg",
    alt: "Slice of cheesecake with three cherries on top",
    calories: 390,
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    category: "bakery",
    price: 1400,
    description: "Moist homemade bread with ripe bananas and walnuts.",
    ingredients: ["Bananas", "Wheat flour", "Walnuts", "Brown sugar", "Eggs"],
    image: "/images/banana-bread.svg",
    alt: "Loaf of banana bread with a golden crust",
    calories: 310,
  },
];

export const offers: Offer[] = [
  {
    id: "morning",
    tag: "07:30 – 10:00",
    title: "Morning Set",
    text: "Any espresso-based drink and a butter croissant for 2 400 ₸.",
  },
  {
    id: "student",
    tag: "Mon – Fri",
    title: "Study Break",
    text: "Show your student card and get 10% off drinks in the afternoon.",
  },
  {
    id: "friends",
    tag: "Weekends",
    title: "Coffee for Two",
    text: "Two drinks and one dessert to share for 4 200 ₸.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Aigerim S.",
    role: "University student",
    quote:
      "The flat white is always smooth, and the corner table by the window is perfect for studying.",
  },
  {
    id: "t2",
    name: "Dmitry K.",
    role: "Freelance designer",
    quote:
      "I work here two or three times a week. The Wi-Fi is stable and the cold brew is the best in town.",
  },
  {
    id: "t3",
    name: "Marina T.",
    role: "Teacher",
    quote:
      "I love the cinnamon rolls. They are still warm when you get them and the staff is very friendly.",
  },
];

export function formatPrice(value: number): string {
  return `${value.toLocaleString("ru-RU").replace(/\u00a0/g, " ")} ₸`;
}
