import { CalendarDays, CarFront, Utensils } from "lucide-react";
import { IMG_PAGODA_VIEWPOINT, IMG_PINE_TRAIL, IMG_SHAN_NOODLES } from "./catalog.js";
export const trendingGuides = [
  {
    slug: "highland-trails",
    title: "Walk the highland trails",
    category: "Outdoors",
    description:
      "Follow pine-lined paths and open ridges around Mount Ohsi and Main Maye Mountain.",
    image: IMG_PINE_TRAIL,
    alt: "A footpath through a pine forest",
  },
  {
    slug: "local-life",
    title: "Spend a morning at Myoma Market",
    category: "Local life",
    description:
      "Start in town with fresh produce, Shan flavors, and a walk through the market stalls.",
    image: IMG_SHAN_NOODLES,
    alt: "Shan noodles and tea served by a window",
  },
  {
    slug: "pagodas",
    title: "Visit Kakku and Pindaya",
    category: "Heritage",
    description: "Explore Kakku’s rows of stupas and the sacred caves of Pindaya.",
    image: IMG_PAGODA_VIEWPOINT,
    alt: "Stupas overlooking misty hills",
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
