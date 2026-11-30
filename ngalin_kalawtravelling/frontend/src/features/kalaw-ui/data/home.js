import { CalendarDays, CarFront, Utensils } from "lucide-react";
import { IMG_BOUTIQUE_VILLA, IMG_PINE_TRAIL, IMG_VERANDA_DINING } from "./catalog.js";
export const trendingGuides = [
  {
    slug: "places-to-visit",
    href: "/destinations",
    title: "Places to Visit",
    category: "Destinations",
    description: "Discover pine trails, mountain viewpoints, markets, and pagodas around Kalaw.",
    image: IMG_PINE_TRAIL,
    alt: "A footpath through a pine forest",
  },
  {
    slug: "restaurants",
    href: "/dining",
    title: "Restaurants",
    category: "Dining",
    description: "Find local restaurants, Shan food, cafes, and places to share a meal.",
    image: IMG_VERANDA_DINING,
    alt: "A restaurant veranda set for dining",
  },
  {
    slug: "hotels",
    href: "/stays",
    title: "Hotels",
    category: "Stays",
    description: "Browse hotels, boutique stays, and quiet retreats for your visit to Kalaw.",
    image: IMG_BOUTIQUE_VILLA,
    alt: "A boutique villa surrounded by greenery",
  },
];
export const planningLinks = [
  {
    to: "/dining",
    icon: Utensils,
    title: "Find local food",
    description: "Shan noodles, tea shops, and places to eat.",
  },
  {
    to: "/rentals",
    icon: CarFront,
    title: "Get around Kalaw",
    description: "Compare local transport, rentals, and transfers.",
  },
  {
    to: "/this-month",
    icon: CalendarDays,
    title: "See what’s in season",
    description: "Find seasonal walks, blooms, and festivals.",
  },
];
export const searchCategories = [
  ["all", "Everything"],
  ["destinations", "Destinations"],
  ["stays", "Stays"],
  ["experiences", "Experiences"],
  ["dining", "Dining"],
  ["rentals", "Rentals"],
];
export const sectionTitle = "text-[clamp(2.7rem,5.6vw,4.5rem)] text-catalog-forest";
export const textLink =
  "inline-flex min-h-11 items-center gap-2 text-sm font-bold text-catalog-forest underline decoration-catalog-brass/60 underline-offset-4 hover:decoration-current";
