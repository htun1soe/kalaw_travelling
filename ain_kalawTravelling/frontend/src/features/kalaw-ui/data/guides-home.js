import { kalawImage } from "./guideImages.js";
export const discoverCards = [
  {
    label: "HIGHLAND TRAILS",
    title: "Follow the green road",
    description:
      "Explore rolling green hills, patchwork fields, and winding rural roads around Kalaw.",
    image: kalawImage("fairyland.jpg"),
    alt: "A campsite among pine trees in Kalaw",
    action: "Explore the highlands",
    slug: "highland-trails",
  },
  {
    label: "TOWN & TASTE",
    title: "A taste of local life",
    description:
      "Browse Kalaw Myoma Market for fresh produce, regional flavors, and the everyday rhythm of town.",
    image: kalawImage("market.jpg"),
    alt: "Colorful local produce at Kalaw Myoma Market",
    action: "Explore local favorites",
    slug: "local-life",
  },
  {
    label: "PAGODAS & HERITAGE",
    title: "Pagodas to wonder at",
    description:
      "Explore Myanmar’s remarkable pagodas, from Kakku’s quiet rows of stupas to the golden chambers of Pindaya.",
    image: kalawImage("kakku-pagoda.jpg"),
    alt: "Ancient stupas at Kakku Pagoda",
    action: "Explore the pagodas",
    slug: "pagodas",
  },
];
export const festivals = [
  {
    label: "TAUNGGYI · NOVEMBER",
    title: "Tazaungdaing Festival",
    description: "A brilliant celebration of light, community, and hot-air balloons.",
    image: kalawImage("tazaungdaing-festival.jpg"),
    alt: "A hot-air balloon surrounded by fireworks at Taunggyi's Tazaungdaing Festival",
  },
  {
    label: "SHAN STATE · NOVEMBER — DECEMBER",
    title: "Shan New Year",
    description: "Welcome a new year with Shan traditions, music, and local food.",
    image: kalawImage("market.jpg"),
    alt: "Fresh produce and flowers at Kalaw Myoma Market",
  },
  {
    label: "MYANMAR · OCTOBER",
    title: "Thadingyut Festival of Lights",
    description: "See pagodas and streets glow during Myanmar’s festival of lights.",
    image: kalawImage("thadingyut-festival.jpg"),
    alt: "A glowing display of candles during the Thadingyut Festival of Lights",
  },
  {
    label: "MYANMAR · APRIL",
    title: "Thingyan Water Festival",
    description:
      "Welcome the traditional New Year with water festivities, music, and community celebrations.",
    image: kalawImage("thingyan-festival.jpg"),
    alt: "A celebrant enjoying Myanmar’s Thingyan water festival",
  },
  {
    label: "KALAW · DECEMBER — FEBRUARY",
    title: "Highland flower season",
    description: "Enjoy cool-weather walks and seasonal blooms along the highland trails.",
    image: kalawImage("cherry-blossom.jpg"),
    alt: "Pink cherry blossoms blooming in the highlands",
  },
  {
    label: "KALAW · JUNE — SEPTEMBER",
    title: "Green-season trails",
    description: "Explore forest paths and vibrant green hills during the rainy months.",
    image: kalawImage("highlands.png"),
    alt: "Green agricultural hills in Shan State",
  },
];
export const seasonalEvents = [
  {
    months: [11, 0, 1],
    season: "DECEMBER — FEBRUARY",
    category: "FLOWER & NATURE SEASON",
    title: "Cool-season flower trails",
    description:
      "Enjoy crisp highland air and seasonal blooms along Kalaw’s pine-lined walking paths.",
    location: "Kalaw & the Shan Highlands",
    image: kalawImage("cherry-blossom.jpg"),
    alt: "Pink cherry blossoms in bloom during the cool season",
  },
  {
    months: [3],
    season: "APRIL",
    category: "NEW YEAR CELEBRATION",
    title: "Thingyan Water Festival",
    description:
      "Celebrate Myanmar’s lively traditional New Year with music, community, and water festivities.",
    location: "Across Myanmar",
    image: kalawImage("thingyan-festival.jpg"),
    alt: "A celebrant enjoying Myanmar’s Thingyan water festival",
  },
  {
    months: [5, 6, 7, 8],
    season: "JUNE — SEPTEMBER",
    category: "GREEN SEASON",
    title: "Misty highland walks",
    description: "Follow lush trails and see the hillsides turn green during the rainy season.",
    location: "Kalaw & nearby trails",
    image: kalawImage("highlands.png"),
    alt: "Bright green agricultural hills in the rainy season",
  },
  {
    months: [9],
    season: "OCTOBER",
    category: "FESTIVAL OF LIGHTS",
    title: "Thadingyut Festival",
    description: "See homes, streets, and pagodas glow for Myanmar’s joyful festival of lights.",
    location: "Across Myanmar",
    image: kalawImage("thadingyut-festival.jpg"),
    alt: "A glowing display of candles during the Thadingyut Festival of Lights",
  },
  {
    months: [10],
    season: "NOVEMBER",
    category: "BALLOON FESTIVAL",
    title: "Taunggyi Tazaungdaing",
    description:
      "Experience the famous hot-air balloon celebrations held in Shan State around Tazaungdaing.",
    location: "Taunggyi, Shan State",
    image: kalawImage("tazaungdaing-festival.jpg"),
    alt: "A hot-air balloon surrounded by fireworks at Taunggyi's Tazaungdaing Festival",
  },
  {
    months: [10, 11],
    season: "NOVEMBER — DECEMBER",
    category: "SHAN CULTURE",
    title: "Shan New Year",
    description: "Discover Shan traditions, local food, music, and community celebrations.",
    location: "Shan State",
    image: kalawImage("local-culture.jpg"),
    alt: "Local produce and flowers at a Shan market",
  },
  {
    months: [10, 11, 0, 1],
    season: "COOL SEASON",
    category: "PLACES TO EXPLORE",
    title: "Kalaw pine trails",
    description:
      "Make the most of the cool highland air on a walk beneath Kalaw’s peaceful pine trees.",
    location: "Kalaw",
    image: kalawImage("highlands.png"),
    alt: "Green fields and mountain ridges in the Shan highlands",
  },
  {
    months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    season: "ALL YEAR",
    category: "LOCAL PLACE TO VISIT",
    title: "Kalaw morning market",
    description:
      "Browse the town market for local produce, everyday flavors, and a glimpse of life in Kalaw.",
    location: "Kalaw town",
    image: kalawImage("market.jpg"),
    alt: "Fresh local produce displayed at Kalaw Myoma Market",
  },
];
/** Events highlighted for a given month (0 = January). */
export function eventsForMonth(month) {
  return seasonalEvents.filter((event) => event.months.includes(month));
}
export const sampleLandListings = [
  {
    id: "pine-ridge-plot",
    title: "Pine Ridge Plot",
    category: "Residential",
    location: "Kalaw Township",
    area: "0.25 acre",
    price: "MMK 18,500,000",
    description: "Sample hillside land with open views of the surrounding pine country.",
    image: kalawImage("countryside.jpg"),
    alt: "Cultivated countryside used to illustrate a sample land listing",
  },
  {
    id: "green-valley-farm",
    title: "Green Valley Farmland",
    category: "Farmland",
    location: "Kalaw outskirts",
    area: "1.2 acres",
    price: "MMK 42,000,000",
    description: "Sample acreage with broad meadow views and room to grow.",
    image: kalawImage("highlands.png"),
    alt: "Highland fields used to illustrate sample farmland",
  },
  {
    id: "market-road-parcel",
    title: "Market Road Parcel",
    category: "Commercial",
    location: "Central Kalaw",
    area: "0.12 acre",
    price: "MMK 28,000,000",
    description: "Sample town parcel suited to a small shop or local business.",
    image: kalawImage("countryside.jpg"),
    alt: "Shan countryside used to illustrate a sample land parcel",
  },
];
export const landCategories = ["All land", "Residential", "Farmland", "Commercial"];
/** Filters land listings by type and by a free-text search over name, location and type. */
export function filterLandListings(listings, category, query) {
  const normalizedQuery = query.trim().toLowerCase();
  return listings.filter((listing) => {
    const matchesCategory = category === "All land" || listing.category === category;
    const matchesQuery =
      !normalizedQuery ||
      `${listing.title} ${listing.location} ${listing.category}`
        .toLowerCase()
        .includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}
