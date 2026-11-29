export type ProductCategory = "Seating" | "Lighting" | "Objects";

export type Product = {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  color: string;
  accent: string;
  shape: "orb" | "chair" | "lamp";
  description: string;
};

export type CartItem = {
  productId: number;
  quantity: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Arc Lounge",
    category: "Seating",
    price: 1480,
    color: "#d9bba0",
    accent: "#9f6f54",
    shape: "chair",
    description: "Sculptural comfort shaped for slow, considered living.",
  },
  {
    id: 2,
    name: "Halo Lamp",
    category: "Lighting",
    price: 620,
    color: "#d9ef86",
    accent: "#7e9d38",
    shape: "lamp",
    description: "A softly glowing halo with a warm, architectural presence.",
  },
  {
    id: 3,
    name: "Pebble One",
    category: "Objects",
    price: 340,
    color: "#b9cbbd",
    accent: "#668175",
    shape: "orb",
    description: "A hand-finished vessel inspired by river stones.",
  },
  {
    id: 4,
    name: "Fold Chair",
    category: "Seating",
    price: 980,
    color: "#c7a9cf",
    accent: "#76577e",
    shape: "chair",
    description: "A compact lounge chair with a fluid, folded silhouette.",
  },
  {
    id: 5,
    name: "Solstice 02",
    category: "Lighting",
    price: 760,
    color: "#efb58b",
    accent: "#c46f40",
    shape: "lamp",
    description: "Directional table light for intimate evening spaces.",
  },
  {
    id: 6,
    name: "Ripple Form",
    category: "Objects",
    price: 410,
    color: "#99b6d2",
    accent: "#53799d",
    shape: "orb",
    description: "A rhythmic sculptural object in a satin mineral finish.",
  },
];

export const getProduct = (id: number) =>
  products.find((product) => product.id === id);
