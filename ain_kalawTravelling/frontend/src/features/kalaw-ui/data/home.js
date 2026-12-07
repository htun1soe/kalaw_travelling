import { CalendarDays, CarFront, Utensils } from "lucide-react";
export const trendingGuides = [
  {
    slug: "places-to-visit",
    href: "/destinations",
    title: "Places to Visit",
    category: "Destinations",
    description: "Follow pine trails to hilltop pagodas and mountain viewpoints.",
    image: new URL("../assets/images/explore/pagoda-viewpoint.webp", import.meta.url).href,
    alt: "Golden and brick pagodas above a misty valley",
  },
  {
    slug: "restaurants",
    href: "/dining",
    title: "Restaurants",
    category: "Dining",
    description: "Shan noodles, teahouses and hillside cafés.",
    image: new URL("../assets/images/explore/shan-noodles.webp", import.meta.url).href,
    alt: "A bowl of Shan noodles and a teapot beside an open window",
  },
  {
    slug: "hotels",
    href: "/stays",
    title: "Hotels",
    category: "Stays",
    description: "Garden guesthouses and quiet lodges among the pines.",
    image: new URL("../assets/images/explore/garden-villa.webp", import.meta.url).href,
    alt: "A wooden lodge with a veranda overlooking a flower garden",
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
export const sectionTitle = "text-[clamp(2.125rem,5.6vw,4.5rem)] text-catalog-forest";
export const textLink =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-primary/50 bg-card px-3 text-xs font-bold text-primary-hover hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors sm:px-5 sm:text-sm";
