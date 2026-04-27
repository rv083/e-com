import type { Category, Product, PromoBanner } from "../types";

export const categories: Category[] = [
  {
    id: 1,
    title: "Kitchen Essentials",
    image:
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Modern Decor",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Smart Electronics",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Books & Journals",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Wellness Picks",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Home Office",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
];

export const featuredProducts: Product[] = [
  {
    id: 1,
    title: "Stoneware Dining Set",
    price: "$89.00",
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Minimal Table Lamp",
    price: "$54.00",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Wireless Headphones",
    price: "$129.00",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Soft Knit Throw",
    price: "$42.00",
    image:
      "https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Ceramic Vase Pair",
    price: "$68.00",
    image:
      "https://images.unsplash.com/photo-1612196808214-b7e239e5cb86?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Leather Journal",
    price: "$24.00",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    title: "Portable Speaker",
    price: "$76.00",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    title: "Glass Storage Jars",
    price: "$31.00",
    image:
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=900&q=80",
  },
];

export const trendingProducts: Product[] = [
  {
    id: 9,
    title: "Aroma Diffuser",
    price: "$39.00",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    title: "Desk Organizer Tray",
    price: "$28.00",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    title: "Smart Coffee Mug",
    price: "$59.00",
    badge: "Hot",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    title: "Woven Storage Basket",
    price: "$34.00",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
];

export const promoBanners: PromoBanner[] = [
  {
    id: 1,
    title: "Refresh Your Kitchen",
    subtitle: "Elevated daily essentials with warm modern textures.",
    buttonText: "Explore Kitchen",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Smart Living Upgrades",
    subtitle: "Curated gadgets made for cleaner desks and calmer homes.",
    buttonText: "Discover Tech",
    image:
      "https://images.unsplash.com/photo-1511556670410-f39e9b6c20f0?auto=format&fit=crop&w=1200&q=80",
  },
];
