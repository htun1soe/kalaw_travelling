export const IMG_HERO_MOUNTAINS = new URL(
  "../assets/images/kalaw_hero_mountains_1794830981605.jpg",
  import.meta.url,
).href;
export const IMG_PINE_TRAIL = new URL(
  "../assets/images/kalaw_pine_trail_1794830982216.jpg",
  import.meta.url,
).href;
export const IMG_BOUTIQUE_VILLA = new URL(
  "../assets/images/kalaw_boutique_villa_1794830982240.jpg",
  import.meta.url,
).href;
export const IMG_SHAN_NOODLES = new URL(
  "../assets/images/kalaw_shan_noodles_1794830982467.jpg",
  import.meta.url,
).href;
export const IMG_ESTATE_HOUSE = new URL(
  "../assets/images/kalaw_estate_house_1794830983239.jpg",
  import.meta.url,
).href;
export const IMG_PAGODA_VIEWPOINT = new URL(
  "../assets/images/kalaw_pagoda_viewpoint_1794830983190.jpg",
  import.meta.url,
).href;
export const IMG_HERITAGE_STATION = new URL(
  "../assets/images/kalaw_heritage_station_1794831881198.jpg",
  import.meta.url,
).href;
export const IMG_HNEE_PAYA = new URL(
  "../assets/images/kalaw_hnee_paya_1794831881481.jpg",
  import.meta.url,
).href;
export const IMG_FOREST_RESERVE = new URL(
  "../assets/images/kalaw_forest_reserve_1794831880554.jpg",
  import.meta.url,
).href;
export const IMG_GARDEN_GUESTHOUSE = new URL(
  "../assets/images/kalaw_garden_guesthouse_1794831881871.jpg",
  import.meta.url,
).href;
export const IMG_CEDAR_CABINS = new URL(
  "../assets/images/kalaw_cedar_cabins_1794831882723.jpg",
  import.meta.url,
).href;
export const IMG_VILLAGE_HOMESTAY = new URL(
  "../assets/images/kalaw_village_homestay_1794831883155.jpg",
  import.meta.url,
).href;
export const IMG_COOKING_WORKSHOP = new URL(
  "../assets/images/kalaw_cooking_workshop_1794831883809.jpg",
  import.meta.url,
).href;
export const IMG_TEA_TERRACES = new URL(
  "../assets/images/kalaw_tea_weaving_1794831883483.jpg",
  import.meta.url,
).href;
export const IMG_VERANDA_DINING = new URL(
  "../assets/images/kalaw_veranda_dining_1794831884421.jpg",
  import.meta.url,
).href;
export const IMG_COFFEE_ROASTERY = new URL(
  "../assets/images/kalaw_coffee_roastery_1794831885104.jpg",
  import.meta.url,
).href;
export const IMG_NEPALI_THALI = new URL(
  "../assets/images/kalaw_nepali_thali_1794831885933.jpg",
  import.meta.url,
).href;
export const IMG_TRAIL_MOTORBIKE = new URL(
  "../assets/images/kalaw_trail_motorbike_1794831885853.jpg",
  import.meta.url,
).href;
export const IMG_TOWN_SCOOTER = new URL(
  "../assets/images/kalaw_town_scooter_1794831886301.jpg",
  import.meta.url,
).href;
export const IMG_RIDGE_LAND = new URL(
  "../assets/images/kalaw_ridge_land_1794831886368.jpg",
  import.meta.url,
).href;
export const IMG_HOSPITALITY_CORNER = new URL(
  "../assets/images/kalaw_hospitality_corner_1794831888087.jpg",
  import.meta.url,
).href;
export const IMG_SUV_4X4 = new URL(
  "../assets/images/kalaw_4x4_suv_1794831887812.jpg",
  import.meta.url,
).href;
export const VID_RIDGE_TOUR = new URL("../assets/videos/kalaw_ridge_tour.mp4", import.meta.url)
  .href;
export const VID_HERITAGE_WALK = new URL(
  "../assets/videos/kalaw_heritage_walk.mp4",
  import.meta.url,
).href;
export const VID_LODGES_TOUR = new URL("../assets/videos/kalaw_lodges_tour.mp4", import.meta.url)
  .href;
export const VID_ESTATE_TOUR = new URL("../assets/videos/kalaw_estate_tour.mp4", import.meta.url)
  .href;
export const VID_CULINARY_REEL = new URL(
  "../assets/videos/kalaw_culinary_reel.mp4",
  import.meta.url,
).href;
export const VID_PLATEAU_DRIVE = new URL(
  "../assets/videos/kalaw_plateau_drive.mp4",
  import.meta.url,
).href;
export function buildFallbackMedia(primaryImage, title) {
  return [
    {
      type: "image",
      src: primaryImage,
      caption: `${title} — Primary View`,
    },
    {
      type: "image",
      src: IMG_HERO_MOUNTAINS,
      caption: `${title} — Highland Surroundings`,
    },
    {
      type: "image",
      src: IMG_PINE_TRAIL,
      caption: `${title} — Pine Ridge Setting`,
    },
    {
      type: "video",
      src: VID_RIDGE_TOUR,
      poster: primaryImage,
      caption: `${title} — Scenic Video Tour`,
    },
  ];
}
export const INITIAL_DESTINATIONS = [
  {
    id: "dest-1",
    slug: "thein-taung-monastery-ridge",
    name: "Thein Taung Monastery Ridge",
    category: "Viewpoints",
    location: "North Ridge, Kalaw",
    elevation: "1,385 m",
    bestTime: "05:45 – 07:30 Dawn",
    duration: "1.5 Hours",
    coordinates: "20.6384° N, 96.5648° E",
    shortDescription:
      "Terraced brick stupas and a sweeping pine-framed overlook where morning fog settles across the Shan plateau.",
    editorialOverview:
      "Perched quietly above the old railway quarter, Thein Taung offers one of Kalaw’s most contemplative dawn rituals. As valley mist rises between the Burmese pines, novice monks sweep the weathered stone steps while woodsmoke curls from surrounding hillside kitchens.",
    highlights: [
      "Unobstructed sunrise horizon over the western Shan ridges",
      "19th-century teakwood prayer hall and quiet meditation terrace",
      "Direct footpath connecting toward the old Pine View ridge trail",
    ],
    image: IMG_PAGODA_VIEWPOINT,
    media: [
      {
        type: "image",
        src: IMG_PAGODA_VIEWPOINT,
        caption: "Terraced brick stupas emerging through dawn pine mist",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Sweeping western Shan plateau horizon at sunrise",
      },
      {
        type: "image",
        src: IMG_PINE_TRAIL,
        caption: "Old footpath linking Thein Taung toward the pine ridge",
      },
      {
        type: "video",
        src: VID_RIDGE_TOUR,
        poster: IMG_PAGODA_VIEWPOINT,
        caption: "Morning Mist & Ridge Panorama Tour",
      },
    ],
    featured: true,
  },
  {
    id: "dest-2",
    slug: "myin-ma-hti-pine-corridor",
    name: "Myin Ma Hti Pine Corridor",
    category: "Hiking & Trekking",
    location: "South-East Kalaw Hills",
    elevation: "1,420 m",
    bestTime: "October – March",
    duration: "Half Day (4 Hours)",
    coordinates: "20.5912° N, 96.6024° E",
    shortDescription:
      "Red-earth footpaths threading beneath towering Khasi pines toward Danu and Pa-O farming hamlets.",
    editorialOverview:
      "Leaving the asphalt behind within fifteen minutes of town, the Myin Ma Hti trail follows ancient pack-horse paths across rolling orange-earth crests. Along the route, ginger plots, wild mountain orchids, and shaded bamboo groves frame quiet views into the lower valleys.",
    highlights: [
      "Gentle rolling grade suitable for slow scenic walking",
      "Pass through seasonal avocado and highland tea smallholdings",
      "Natural limestone cavern sanctuary at the eastern saddle",
    ],
    image: IMG_PINE_TRAIL,
    media: [
      {
        type: "image",
        src: IMG_PINE_TRAIL,
        caption: "Red-earth trail beneath tall Khasi pines",
      },
      {
        type: "image",
        src: IMG_FOREST_RESERVE,
        caption: "Shaded highland oak and pine canopy",
      },
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Smallholder tea slopes along the eastern ridge",
      },
      {
        type: "video",
        src: VID_RIDGE_TOUR,
        poster: IMG_PINE_TRAIL,
        caption: "Myin Ma Hti Pine Corridor Walk",
      },
    ],
    featured: true,
  },
  {
    id: "dest-3",
    slug: "kalaw-heritage-railway-quarter",
    name: "Kalaw Heritage Railway Quarter",
    category: "Cultural Attractions",
    location: "Central Town & Station Road",
    elevation: "1,320 m",
    bestTime: "Morning Market Hours",
    duration: "2 Hours",
    coordinates: "20.6311° N, 96.5612° E",
    shortDescription:
      "Timbered hill-station architecture, century-old stone masonry, and the lively five-day highland market.",
    editorialOverview:
      "Founded in the early 1900s as a cool-weather mountain retreat, Kalaw retains an unhurried cadence along its tree-lined lanes. Early mornings bring hill-tribe growers into the central market with baskets of wild honey, Shan tea leaves, and freshly milled turmeric.",
    highlights: [
      "1914 stone-and-teak railway station still welcoming highland trains",
      "Rotating five-day market bringing Pa-O, Danu, and Taungyo artisans",
      "Historic brick bungalows tucked inside cedar and eucalyptus gardens",
    ],
    image: IMG_HERITAGE_STATION,
    media: [
      {
        type: "image",
        src: IMG_HERITAGE_STATION,
        caption: "1914 stone-and-teak railway station facade",
      },
      {
        type: "image",
        src: IMG_HOSPITALITY_CORNER,
        caption: "Heritage brick and timber corner streets",
      },
      {
        type: "image",
        src: IMG_COFFEE_ROASTERY,
        caption: "Morning espresso & bakery along Station Road",
      },
      {
        type: "video",
        src: VID_HERITAGE_WALK,
        poster: IMG_HERITAGE_STATION,
        caption: "Station Quarter & Market Walk Reel",
      },
    ],
    featured: true,
  },
  {
    id: "dest-4",
    slug: "hnee-paya-bamboo-sanctuary",
    name: "Hnee Paya Bamboo Sanctuary",
    category: "Pagodas & Religious Sites",
    location: "Myin Ka Village Road",
    elevation: "1,340 m",
    bestTime: "Late Afternoon Light",
    duration: "1 Hour",
    coordinates: "20.6194° N, 96.5789° E",
    shortDescription:
      "Home to a 500-year-old woven bamboo Buddha image gilded in warm Shan lacquer.",
    editorialOverview:
      "Set beside a tranquil grove two kilometers south of the clock tower, Hnee Paya houses an extraordinary woven-strip bamboo sculpture crafted over five centuries ago. Outside the hall, moss-covered brick walls overlook terraced cabbage fields.",
    highlights: [
      "Rare surviving woven bamboo lacquerware sculpture",
      "Peaceful village lane ideal for morning cycling",
      "Adjacent roadside teashop serving roasted Shan sesame biscuits",
    ],
    image: IMG_HNEE_PAYA,
    media: [
      {
        type: "image",
        src: IMG_HNEE_PAYA,
        caption: "Woven bamboo Buddha sanctuary in warm Shan lacquer",
      },
      {
        type: "image",
        src: IMG_PAGODA_VIEWPOINT,
        caption: "Surrounding brick stupas and hillside pines",
      },
      {
        type: "image",
        src: IMG_VILLAGE_HOMESTAY,
        caption: "Adjacent Myin Ka village timber dwellings",
      },
      {
        type: "video",
        src: VID_HERITAGE_WALK,
        poster: IMG_HNEE_PAYA,
        caption: "Sacred Heritage & Village Lane Clip",
      },
    ],
    featured: true,
  },
  {
    id: "dest-5",
    slug: "ywa-pu-tea-terraces",
    name: "Ywa Pu Tea Terraces & Crest",
    category: "Hidden Gems",
    location: "Western Escarpment, 9 km",
    elevation: "1,510 m",
    bestTime: "16:00 – 18:00 Sunset",
    duration: "3 Hours",
    coordinates: "20.6540° N, 96.5122° E",
    shortDescription:
      "A little-visited high ridge of family-tended green tea terraces overlooking layers of blue mountain mist.",
    editorialOverview:
      "Few travelers venture west of town toward Ywa Pu, where cool highland winds nurture organic green tea bushes along narrow terraced spurs. In late afternoon, the valley below turns molten bronze as clouds pool between the ridges.",
    highlights: [
      "Zero tour buses; quiet walking ridges and panoramic tea slopes",
      "Tasting freshly pan-fired highland green tea with local growers",
      "Clear stargazing horizon on crisp winter evenings",
    ],
    image: IMG_TEA_TERRACES,
    media: [
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Organic green tea slopes along the western escarpment",
      },
      {
        type: "image",
        src: IMG_RIDGE_LAND,
        caption: "Sunset ridge contours looking west across Shan State",
      },
      {
        type: "image",
        src: IMG_VILLAGE_HOMESTAY,
        caption: "Local tea drying courtyard in Ywa Pu hamlet",
      },
      {
        type: "video",
        src: VID_HERITAGE_WALK,
        poster: IMG_TEA_TERRACES,
        caption: "Ywa Pu Tea Escarpment Reel",
      },
    ],
    featured: true,
  },
  {
    id: "dest-6",
    slug: "palaung-highland-forest-reserve",
    name: "Palaung Highland Forest Reserve",
    category: "Nature & Mountains",
    location: "Northern Watershed",
    elevation: "1,560 m",
    bestTime: "November – February",
    duration: "Full Day",
    coordinates: "20.6845° N, 96.5490° E",
    shortDescription:
      "Old-growth oak, chestnut, and pine forest sheltering birdlife and traditional longhouse settlements.",
    editorialOverview:
      "Rising above Kalaw’s northern watershed, this protected forest belt preserves the cool microclimate that gives Kalaw its crisp mountain air. Guided walks reveal silver oak canopies, wild figs, and ancestral weaving traditions.",
    highlights: [
      "Birdwatching corridor for Himalayan flycatchers and barbets",
      "Community-stewarded watershed trails",
      "Traditional wood-fired lunch hosted in a Palaung mountain hamlet",
    ],
    image: IMG_FOREST_RESERVE,
    media: [
      {
        type: "image",
        src: IMG_FOREST_RESERVE,
        caption: "Protected oak, chestnut, and pine watershed",
      },
      {
        type: "image",
        src: IMG_PINE_TRAIL,
        caption: "High-elevation woodland footpath",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Northern highland mist over the reserve",
      },
      {
        type: "video",
        src: VID_PLATEAU_DRIVE,
        poster: IMG_FOREST_RESERVE,
        caption: "Forest Canopy & Ridge Video Tour",
      },
    ],
    featured: true,
  },
];
export const INITIAL_STAYS = [
  {
    id: "stay-1",
    slug: "kalaw-pine-heritage-lodge",
    name: "The Kalaw Pine Heritage Lodge",
    category: "Hotels",
    location: "Upper Pine Ridge, Kalaw",
    pricePerNight: 145,
    rating: 4.9,
    reviewCount: 84,
    maxGuests: 4,
    bedrooms: 2,
    shortDescription:
      "Restored 1928 teak-and-stone hill lodge wrapped in hydrangea gardens and private pine verandas.",
    description:
      "Originally built as a highland timber surveyor’s residence, The Kalaw Pine Heritage Lodge pairs original Burmese teak joinery with wood-burning hearths, hand-loomed Shan wool throws, and quiet garden suites looking directly into old-growth pines.",
    amenities: [
      "Wood-burning fireplace",
      "Shan breakfast included",
      "Private garden veranda",
      "High-speed Wi-Fi",
      "Trekking concierge",
    ],
    availableFrom: "2026-11-18",
    availableTo: "2027-04-30",
    images: [IMG_BOUTIQUE_VILLA, IMG_VERANDA_DINING, IMG_GARDEN_GUESTHOUSE],
    media: [
      {
        type: "image",
        src: IMG_BOUTIQUE_VILLA,
        caption: "Restored 1928 Burmese teak-and-stone facade",
      },
      {
        type: "image",
        src: IMG_VERANDA_DINING,
        caption: "Candlelit pine veranda & hearth dining",
      },
      {
        type: "image",
        src: IMG_GARDEN_GUESTHOUSE,
        caption: "Blue hydrangea courtyard & stone steps",
      },
      {
        type: "video",
        src: VID_LODGES_TOUR,
        poster: IMG_BOUTIQUE_VILLA,
        caption: "Lodge Grounds & Veranda Tour",
      },
    ],
    featured: true,
  },
  {
    id: "stay-2",
    slug: "misty-ridge-stone-pavilion",
    name: "Misty Ridge Stone Pavilion",
    category: "Private Houses",
    location: "Western Escarpment",
    pricePerNight: 210,
    rating: 4.95,
    reviewCount: 41,
    maxGuests: 6,
    bedrooms: 3,
    shortDescription:
      "Architectural timber-and-limestone mountain house suspended above the terraced tea valley.",
    description:
      "Designed for extended stays and small gatherings, Misty Ridge Stone Pavilion features floor-to-ceiling valley glazing, a stone terrace framed by native ferns, and private chef mornings upon request.",
    amenities: [
      "Panoramic valley deck",
      "Full mountain kitchen",
      "Private chef option",
      "Heated floors",
      "Secure parking",
    ],
    availableFrom: "2026-11-20",
    availableTo: "2027-05-15",
    images: [IMG_ESTATE_HOUSE, IMG_HERO_MOUNTAINS, IMG_RIDGE_LAND],
    media: [
      {
        type: "image",
        src: IMG_ESTATE_HOUSE,
        caption: "Timber-and-limestone pavilion facade",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Unobstructed valley panorama from the terrace",
      },
      {
        type: "image",
        src: IMG_RIDGE_LAND,
        caption: "Western escarpment pine slope vistas",
      },
      {
        type: "video",
        src: VID_ESTATE_TOUR,
        poster: IMG_ESTATE_HOUSE,
        caption: "Pavilion & Escarpment Video Walkthrough",
      },
    ],
    featured: true,
  },
  {
    id: "stay-3",
    slug: "hill-station-garden-guesthouse",
    name: "Hill Station Garden Guesthouse",
    category: "Guesthouses",
    location: "Station Road Quarter",
    pricePerNight: 58,
    rating: 4.7,
    reviewCount: 112,
    maxGuests: 2,
    bedrooms: 1,
    shortDescription:
      "Warm family-run brick guesthouse steps from the morning market and heritage train station.",
    description:
      "Known across Shan State for its generous home-cooked Shan noodle breakfasts and sunlit conservatory, Hill Station Garden Guesthouse is an approachable base for trekkers and slow travelers.",
    amenities: [
      "Complimentary Shan breakfast",
      "Gear storage",
      "Hot rainfall showers",
      "Garden courtyard",
      "Bicycle loan",
    ],
    availableFrom: "2026-11-17",
    availableTo: "2027-06-01",
    images: [IMG_GARDEN_GUESTHOUSE, IMG_SHAN_NOODLES, IMG_HERITAGE_STATION],
    media: [
      {
        type: "image",
        src: IMG_GARDEN_GUESTHOUSE,
        caption: "Sunlit conservatory & brick courtyard",
      },
      {
        type: "image",
        src: IMG_SHAN_NOODLES,
        caption: "Complimentary morning Shan noodle breakfast",
      },
      {
        type: "image",
        src: IMG_HERITAGE_STATION,
        caption: "Two minutes on foot from Kalaw Station",
      },
      {
        type: "video",
        src: VID_LODGES_TOUR,
        poster: IMG_GARDEN_GUESTHOUSE,
        caption: "Guesthouse & Station Quarter Tour",
      },
    ],
    featured: true,
  },
  {
    id: "stay-4",
    slug: "ywa-pu-cedar-sanctuary",
    name: "Ywa Pu Cedar Sanctuary",
    category: "Resorts",
    location: "Ywa Pu Valley, 6 km West",
    pricePerNight: 175,
    rating: 4.85,
    reviewCount: 63,
    maxGuests: 4,
    bedrooms: 2,
    shortDescription:
      "Low-impact hillside cabins nestled among cedar groves with herbal steam baths and organic dining.",
    description:
      "Each freestanding cedar cabin sits lightly on terraced stone piers overlooking a private organic orchard. Evenings center around traditional Shan herbal baths and open-hearth dining.",
    amenities: [
      "Herbal steam pavilion",
      "Farm-to-table dining",
      "Guided dawn walks",
      "Airport transfers",
      "Tea tasting lounge",
    ],
    availableFrom: "2026-11-22",
    availableTo: "2027-04-20",
    images: [IMG_CEDAR_CABINS, IMG_TEA_TERRACES, IMG_FOREST_RESERVE],
    media: [
      {
        type: "image",
        src: IMG_CEDAR_CABINS,
        caption: "Low-impact cedar cabins elevated on stone piers",
      },
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Adjacent organic tea orchard",
      },
      {
        type: "image",
        src: IMG_FOREST_RESERVE,
        caption: "Private morning woodland trail",
      },
      {
        type: "video",
        src: VID_LODGES_TOUR,
        poster: IMG_CEDAR_CABINS,
        caption: "Ywa Pu Cedar Sanctuary Video",
      },
    ],
    featured: false,
  },
  {
    id: "stay-5",
    slug: "daw-mya-tea-village-homestay",
    name: "Daw Mya’s Tea Village Homestay",
    category: "Homestays",
    location: "Myin Ka Hamlet",
    pricePerNight: 42,
    rating: 4.8,
    reviewCount: 57,
    maxGuests: 3,
    bedrooms: 2,
    shortDescription:
      "Authentic wooden farmstead stay with home-roasted green tea and warm Danu hospitality.",
    description:
      "Experience highland village rhythm alongside Daw Mya’s family. Guests sleep in quiet upper-floor teak rooms, wake to roosters and mountain mist, and share seasonal home-grown meals.",
    amenities: [
      "Three home-cooked meals",
      "Tea harvesting walk",
      "Warm blankets",
      "Local guide host",
    ],
    availableFrom: "2026-11-18",
    availableTo: "2027-03-31",
    images: [IMG_VILLAGE_HOMESTAY, IMG_COOKING_WORKSHOP, IMG_TEA_TERRACES],
    media: [
      {
        type: "image",
        src: IMG_VILLAGE_HOMESTAY,
        caption: "Upper-floor teak farmstead rooms in Myin Ka",
      },
      {
        type: "image",
        src: IMG_COOKING_WORKSHOP,
        caption: "Home-cooked Danu highland kitchen dinner",
      },
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Morning walks through family tea plots",
      },
      {
        type: "video",
        src: VID_HERITAGE_WALK,
        poster: IMG_VILLAGE_HOMESTAY,
        caption: "Village Homestay & Tea Hamlet Tour",
      },
    ],
    featured: false,
  },
];
export const INITIAL_EXPERIENCES = [
  {
    id: "exp-1",
    slug: "pine-ridge-to-inle-trek",
    title: "Three-Day Kalaw to Inle Ridge Trek",
    category: "Guided Trekking",
    location: "Kalaw to Inle Watershed",
    duration: "3 Days / 2 Nights",
    pricePerGuest: 115,
    maxGroupSize: 6,
    difficulty: "Moderate",
    guideName: "Ko Sai Lin (Licensed Shan Guide)",
    shortDescription:
      "Traverse pine crests, red-earth farmlands, and Danu & Pa-O villages with homestay meals along the way.",
    included: [
      "Licensed local mountain guide",
      "Two village homestay nights",
      "Freshly prepared trail lunches",
      "Luggage forwarding to Inle",
    ],
    image: IMG_PINE_TRAIL,
    media: [
      {
        type: "image",
        src: IMG_PINE_TRAIL,
        caption: "Khasi pine ridge corridor heading toward Inle",
      },
      {
        type: "image",
        src: IMG_VILLAGE_HOMESTAY,
        caption: "Evening stop in a traditional Danu village home",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Highland plateau vistas along Day 2 ridge",
      },
      {
        type: "video",
        src: VID_RIDGE_TOUR,
        poster: IMG_PINE_TRAIL,
        caption: "Kalaw to Inle Trek Preview Reel",
      },
    ],
    featured: true,
  },
  {
    id: "exp-2",
    slug: "dawn-mist-photography-walk",
    title: "Dawn Mist & Monastery Photography Walk",
    category: "Photography Tours",
    location: "Thein Taung & Old Quarter",
    duration: "3.5 Hours (05:30 start)",
    pricePerGuest: 48,
    maxGroupSize: 4,
    difficulty: "Gentle",
    guideName: "Ma Hnin Wai",
    shortDescription:
      "Capture first light breaking across misty Shan stupas, pine silhouettes, and morning market portraits.",
    included: [
      "Sunrise ridge access",
      "Hot mountain tea & sesame snacks",
      "Field composition coaching",
    ],
    image: IMG_PAGODA_VIEWPOINT,
    media: [
      {
        type: "image",
        src: IMG_PAGODA_VIEWPOINT,
        caption: "First light across Thein Taung brick stupas",
      },
      {
        type: "image",
        src: IMG_HERITAGE_STATION,
        caption: "Morning mist along the historic rail corridor",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Golden hour mountain layers from North Ridge",
      },
      {
        type: "video",
        src: VID_RIDGE_TOUR,
        poster: IMG_PAGODA_VIEWPOINT,
        caption: "Dawn Mist Photo Walk Reel",
      },
    ],
    featured: true,
  },
  {
    id: "exp-3",
    slug: "shan-highland-kitchen-workshop",
    title: "Market Foraging & Shan Highland Kitchen",
    category: "Culinary Workshops",
    location: "Central Market & Teak Kitchen",
    duration: "4 Hours",
    pricePerGuest: 55,
    maxGroupSize: 6,
    difficulty: "Gentle",
    guideName: "Chef Nan Kham",
    shortDescription:
      "Shop the five-day market for heirloom herbs, then cook Shan noodles, tofu nway, and tea leaf salad.",
    included: [
      "Guided morning market tour",
      "All organic ingredients",
      "Full four-course lunch & tea pairing",
    ],
    image: IMG_COOKING_WORKSHOP,
    media: [
      {
        type: "image",
        src: IMG_COOKING_WORKSHOP,
        caption: "Highland kitchen counter with fresh Shan herbs",
      },
      {
        type: "image",
        src: IMG_SHAN_NOODLES,
        caption: "Hand-pulled Shan khao swe & roasted chili oil",
      },
      {
        type: "image",
        src: IMG_NEPALI_THALI,
        caption: "Regional spices and mountain produce from market",
      },
      {
        type: "video",
        src: VID_CULINARY_REEL,
        poster: IMG_COOKING_WORKSHOP,
        caption: "Market & Shan Kitchen Preview",
      },
    ],
    featured: true,
  },
  {
    id: "exp-4",
    slug: "palaung-weaving-tea-immersion",
    title: "Palaung Tea Harvest & Loom Immersion",
    category: "Cultural Immersion",
    location: "Northern Highlands",
    duration: "Full Day (6 Hours)",
    pricePerGuest: 68,
    maxGroupSize: 5,
    difficulty: "Moderate",
    guideName: "U Kyaw Min",
    shortDescription:
      "Spend a day with hillside tea growers learning pan-firing techniques and natural backstrap weaving.",
    included: [
      "4x4 ridge transport",
      "Traditional village lunch",
      "Hand-roasted tea pouch to take home",
    ],
    image: IMG_TEA_TERRACES,
    media: [
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Hand-picking fresh highland tea leaves",
      },
      {
        type: "image",
        src: IMG_FOREST_RESERVE,
        caption: "Northern watershed forest trail to hamlet",
      },
      {
        type: "image",
        src: IMG_VILLAGE_HOMESTAY,
        caption: "Traditional backstrap loom & courtyard hospitality",
      },
      {
        type: "video",
        src: VID_HERITAGE_WALK,
        poster: IMG_TEA_TERRACES,
        caption: "Tea Harvest & Weaving Reel",
      },
    ],
    featured: false,
  },
];
export const INITIAL_RESTAURANTS = [
  {
    id: "rest-1",
    slug: "shan-hearth-teahouse",
    name: "Shan Hearth & Morning Teahouse",
    cuisine: "Authentic Shan Highland",
    location: "Union Highway, Near Clock Tower",
    priceRange: "$",
    openingHours: "06:30 – 15:00 Daily",
    signatureDishes: [
      "Warm Shan Noodles (Shan Khao Swe)",
      "Tofu Nway with Roasted Chili",
      "Steamed Tea Leaf Flatbread",
    ],
    shortDescription:
      "Sunlit timber teahouse serving hand-pulled rice noodles, fermented mustard greens, and roasted mountain green tea.",
    description:
      "Every morning from half past six, locals and trekkers gather around weathered teak tables for bowls of golden turmeric-broth Shan noodles topped with crushed peanuts and house-pickled greens.",
    image: IMG_SHAN_NOODLES,
    media: [
      {
        type: "image",
        src: IMG_SHAN_NOODLES,
        caption: "Steaming ceramic bowls of golden turmeric Shan noodles",
      },
      {
        type: "image",
        src: IMG_COOKING_WORKSHOP,
        caption: "Morning prep of crushed peanuts and pickled greens",
      },
      {
        type: "image",
        src: IMG_HERITAGE_STATION,
        caption: "Union Highway timber dining terrace",
      },
      {
        type: "video",
        src: VID_CULINARY_REEL,
        poster: IMG_SHAN_NOODLES,
        caption: "Morning Teahouse & Shan Table Reel",
      },
    ],
    featured: true,
  },
  {
    id: "rest-2",
    slug: "pine-veranda-table",
    name: "The Pine Veranda Table",
    cuisine: "Highland Farm-to-Table",
    location: "Upper Pine Ridge",
    priceRange: "$$$",
    openingHours: "12:00 – 21:30 Daily",
    signatureDishes: [
      "Wood-Fired Shan Chicken with Wild Ginger",
      "Avocado & Roasted Sesame Salad",
      "Heirloom Tomato Broth",
    ],
    shortDescription:
      "Candlelit veranda dining celebrating organic Kalaw valley produce, wild mountain herbs, and slow-cooked curries.",
    description:
      "Set beneath old pine rafters with an open stone hearth, The Pine Veranda Table sources ninety percent of its seasonal menu within twelve kilometers of Kalaw.",
    image: IMG_VERANDA_DINING,
    media: [
      {
        type: "image",
        src: IMG_VERANDA_DINING,
        caption: "Candlelit wooden veranda under the pines",
      },
      {
        type: "image",
        src: IMG_BOUTIQUE_VILLA,
        caption: "Stone courtyard entrance at Upper Pine Ridge",
      },
      {
        type: "image",
        src: IMG_SHAN_NOODLES,
        caption: "Organic valley ingredients & slow-simmered broths",
      },
      {
        type: "video",
        src: VID_CULINARY_REEL,
        poster: IMG_VERANDA_DINING,
        caption: "Evening Veranda Dining Preview",
      },
    ],
    featured: true,
  },
  {
    id: "rest-3",
    slug: "station-roastery-bakery",
    name: "Station Road Roastery & Bakery",
    cuisine: "Artisanal Coffee & Pastry",
    location: "Station Road",
    priceRange: "$$",
    openingHours: "07:00 – 18:00 Daily",
    signatureDishes: [
      "Single-Origin Ywangan Pour-Over",
      "Cardamom Buckwheat Loaf",
      "Wildflower Honey Tart",
    ],
    shortDescription:
      "Small-batch Shan State Arabica roasted in-house alongside warm sourdough loaves and hill honey.",
    description:
      "Partnering directly with smallholder coffee growers in neighboring Ywangan and Pindaya, this quiet brick storefront pours washed and natural highland coffees in a serene reading room.",
    image: IMG_COFFEE_ROASTERY,
    media: [
      {
        type: "image",
        src: IMG_COFFEE_ROASTERY,
        caption: "Small-batch Ywangan pour-over bar & sourdough",
      },
      {
        type: "image",
        src: IMG_HERITAGE_STATION,
        caption: "Calm brick storefront along Station Road",
      },
      {
        type: "image",
        src: IMG_HOSPITALITY_CORNER,
        caption: "Warm reading nook & outdoor courtyard tables",
      },
      {
        type: "video",
        src: VID_CULINARY_REEL,
        poster: IMG_COFFEE_ROASTERY,
        caption: "Roastery & Bakery Atmosphere Clip",
      },
    ],
    featured: true,
  },
  {
    id: "rest-4",
    slug: "everest-nepali-kitchen",
    name: "Everest Highland Nepali Kitchen",
    cuisine: "Nepali & Gurkha Heritage",
    location: "Market Lane",
    priceRange: "$",
    openingHours: "11:00 – 20:30 Daily",
    signatureDishes: ["Clay-Pot Mutton Thali", "Handmade Mountain Momos", "Spiced Ginger Chai"],
    shortDescription:
      "Beloved multi-generational kitchen honoring Kalaw’s historic Gurkha community with hearty mountain thalis.",
    description:
      "Warm clay bowls of lentil dhal, crisp papadum, and steamed momos make Everest Kitchen a comforting evening stop after cool ridge walks.",
    image: IMG_NEPALI_THALI,
    media: [
      {
        type: "image",
        src: IMG_NEPALI_THALI,
        caption: "Clay-pot mutton thali with crisp papadum & dhal",
      },
      {
        type: "image",
        src: IMG_COOKING_WORKSHOP,
        caption: "Handmade mountain momos & ginger spice blends",
      },
      {
        type: "image",
        src: IMG_VERANDA_DINING,
        caption: "Cozy evening dining room off Market Lane",
      },
      {
        type: "video",
        src: VID_CULINARY_REEL,
        poster: IMG_NEPALI_THALI,
        caption: "Everest Nepali Kitchen Reel",
      },
    ],
    featured: false,
  },
];
export const INITIAL_RENTALS = [
  {
    id: "rent-1",
    slug: "honda-crf-trail-motorbike",
    name: "250cc Highland Trail Motorbike",
    category: "Motorbike Rentals",
    location: "Central Kalaw Depot",
    pricePerDay: 24,
    transmissionOrService: "Manual 6-Speed · Dual-Sport",
    capacity: "1–2 Riders",
    includesDriver: false,
    shortDescription:
      "Well-maintained dual-sport motorbike suited for paved ridge roads and rural village lanes toward Pindaya.",
    terms: [
      "2 helmets & rain ponchos included",
      "Valid motorcycle license required",
      "Full tank provided at pickup",
    ],
    image: IMG_TRAIL_MOTORBIKE,
    media: [
      {
        type: "image",
        src: IMG_TRAIL_MOTORBIKE,
        caption: "250cc dual-sport ready for Shan ridge roads",
      },
      {
        type: "image",
        src: IMG_PINE_TRAIL,
        caption: "Scenic rural lanes toward Pindaya plateau",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Highland switchbacks above Kalaw",
      },
      {
        type: "video",
        src: VID_PLATEAU_DRIVE,
        poster: IMG_TRAIL_MOTORBIKE,
        caption: "Trail Bike & Highland Route Reel",
      },
    ],
    available: true,
  },
  {
    id: "rent-2",
    slug: "step-through-town-scooter",
    name: "125cc Town & Monastery Scooter",
    category: "Motorbike Rentals",
    location: "Station Road",
    pricePerDay: 12,
    transmissionOrService: "Automatic",
    capacity: "1–2 Riders",
    includesDriver: false,
    shortDescription:
      "Nimble automatic scooter ideal for visiting Hnee Paya, Viewpoint ridges, and morning coffee runs.",
    terms: [
      "Two certified helmets included",
      "Roadside assistance within 25 km",
      "No off-road singletrack",
    ],
    image: IMG_TOWN_SCOOTER,
    media: [
      {
        type: "image",
        src: IMG_TOWN_SCOOTER,
        caption: "Nimble 125cc automatic scooter with helmets",
      },
      {
        type: "image",
        src: IMG_HNEE_PAYA,
        caption: "Ideal loop out to Hnee Paya bamboo shrine",
      },
      {
        type: "image",
        src: IMG_COFFEE_ROASTERY,
        caption: "Easy parking along Station Road cafés",
      },
      {
        type: "video",
        src: VID_PLATEAU_DRIVE,
        poster: IMG_TOWN_SCOOTER,
        caption: "Town Scooter Loop Preview",
      },
    ],
    available: true,
  },
  {
    id: "rent-3",
    slug: "private-4x4-suv-with-driver",
    name: "Private Highland 4x4 SUV + Driver",
    category: "Private Drivers",
    location: "Kalaw · Heho · Pindaya · Inle",
    pricePerDay: 78,
    transmissionOrService: "English-Speaking Local Driver",
    capacity: "Up to 4 Passengers",
    includesDriver: true,
    shortDescription:
      "Comfortable air-conditioned 4x4 with an experienced mountain driver for custom day loops or airport transfers.",
    terms: [
      "Fuel and driver meals included",
      "Flexible sunrise & sunset stops",
      "Direct pickup from any Kalaw stay",
    ],
    image: IMG_SUV_4X4,
    media: [
      {
        type: "image",
        src: IMG_SUV_4X4,
        caption: "Air-conditioned 4x4 SUV prepared for plateau loops",
      },
      {
        type: "image",
        src: IMG_RIDGE_LAND,
        caption: "Private sunset ridge viewpoints along the western rim",
      },
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Custom stops at highland tea villages & Pindaya",
      },
      {
        type: "video",
        src: VID_PLATEAU_DRIVE,
        poster: IMG_SUV_4X4,
        caption: "Private 4x4 Mountain Touring Reel",
      },
    ],
    available: true,
  },
  {
    id: "rent-4",
    slug: "heho-airport-private-sedan",
    name: "Heho Airport & Inle Private Transfer",
    category: "Local Transfers",
    location: "Heho Airport (HEH) ↔ Kalaw",
    pricePerDay: 45,
    transmissionOrService: "Private Point-to-Point Sedan",
    capacity: "Up to 3 Passengers + Luggage",
    includesDriver: true,
    shortDescription:
      "Punctual 50-minute scenic transfer along pine-lined mountain switchbacks directly to your lodge.",
    terms: [
      "Flight delay monitoring included",
      "Bottled highland water onboard",
      "Luggage handling",
    ],
    image: IMG_HERITAGE_STATION,
    media: [
      {
        type: "image",
        src: IMG_HERITAGE_STATION,
        caption: "Punctual arrival pickup to central Kalaw lodges",
      },
      {
        type: "image",
        src: IMG_SUV_4X4,
        caption: "Private luggage-friendly highland transfer vehicle",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "50-minute scenic ascent from Heho Airport",
      },
      {
        type: "video",
        src: VID_PLATEAU_DRIVE,
        poster: IMG_HERITAGE_STATION,
        caption: "Heho – Kalaw Transfer Corridor Reel",
      },
    ],
    available: true,
  },
];
export const INITIAL_PROPERTIES = [
  {
    id: "prop-1",
    slug: "pine-ridge-timber-stone-residence",
    title: "Pine Ridge Timber & Stone Residence",
    category: "Houses for Sale",
    location: "Quarter 3, Upper Pine Ridge",
    price: 385000,
    priceUnit: "total",
    areaSize: "0.42 Acres · 3,100 sq ft",
    bedrooms: 4,
    bathrooms: 3,
    titleStatus: "Freehold Grant Land (Verified)",
    agentName: "U Than Htut · Shan Highland Realty",
    agentContact: "realty@kalawtravel.com",
    shortDescription:
      "Architect-built teak and hand-cut limestone home with panoramic western valley terraces and stone gardens.",
    description:
      "Set on a quiet wooded cul-de-sac ten minutes from Kalaw clock tower, this newly crafted timber-and-stone residence features double-glazed valley windows, an outdoor stone terrace, solar hot water, and mature Burmese pine canopy.",
    features: [
      "Panoramic mist-valley deck",
      "Two stone fireplaces",
      "Deep spring well + filtration",
      "Caretaker cottage on plot",
    ],
    images: [IMG_ESTATE_HOUSE, IMG_CEDAR_CABINS, IMG_HERO_MOUNTAINS],
    media: [
      {
        type: "image",
        src: IMG_ESTATE_HOUSE,
        caption: "Architect-built Burmese teak & limestone residence",
      },
      {
        type: "image",
        src: IMG_CEDAR_CABINS,
        caption: "Quiet caretaker cottage & mature pine grounds",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Unobstructed western mist-valley terrace view",
      },
      {
        type: "video",
        src: VID_ESTATE_TOUR,
        poster: IMG_ESTATE_HOUSE,
        caption: "Pine Ridge Residence Video Walkthrough",
      },
    ],
    featured: true,
    status: "Active",
  },
  {
    id: "prop-2",
    slug: "colonial-veranda-heritage-bungalow",
    title: "Colonial Veranda Heritage Bungalow",
    category: "Houses for Rent",
    location: "Church Hill Lane, Kalaw",
    price: 1650,
    priceUnit: "per month",
    areaSize: "0.35 Acres · 2,400 sq ft",
    bedrooms: 3,
    bathrooms: 2,
    titleStatus: "Long-Term Lease (6–24 Months)",
    agentName: "Ma Su Myat",
    agentContact: "lettings@kalawtravel.com",
    shortDescription:
      "Restored 1930s brick-and-teak cottage surrounded by hydrangea beds, available furnished for seasonal residency.",
    description:
      "Ideal for writers, remote founders, or families seeking cool mountain living. Includes high-speed fiber internet, restored wood floors, a sunny breakfast conservatory, and weekly garden upkeep.",
    features: [
      "Fully furnished in Burmese teak",
      "Fiber internet installed",
      "Wood stove heating",
      "Private gated driveway",
    ],
    images: [IMG_BOUTIQUE_VILLA, IMG_GARDEN_GUESTHOUSE, IMG_VERANDA_DINING],
    media: [
      {
        type: "image",
        src: IMG_BOUTIQUE_VILLA,
        caption: "Restored 1930s brick-and-teak veranda facade",
      },
      {
        type: "image",
        src: IMG_GARDEN_GUESTHOUSE,
        caption: "Hydrangea courtyard & gated private driveway",
      },
      {
        type: "image",
        src: IMG_VERANDA_DINING,
        caption: "Furnished sunlit conservatory & teak dining area",
      },
      {
        type: "video",
        src: VID_LODGES_TOUR,
        poster: IMG_BOUTIQUE_VILLA,
        caption: "Heritage Bungalow Property Reel",
      },
    ],
    featured: true,
    status: "Active",
  },
  {
    id: "prop-3",
    slug: "ywa-pu-elevated-ridge-acreage",
    title: "Ywa Pu Elevated Ridge Acreage",
    category: "Land for Sale",
    location: "Western Escarpment, 4.5 km",
    price: 145000,
    priceUnit: "total",
    areaSize: "1.85 Acres",
    titleStatus: "Form 105 Agricultural / Buildable Conversion",
    agentName: "U Than Htut · Shan Highland Realty",
    agentContact: "realty@kalawtravel.com",
    shortDescription:
      "Gentle south-facing pine slope with unobstructed sunrise and sunset ridge vistas, ready for boutique eco-lodges.",
    description:
      "Connected by an all-weather gravel lane with municipal power poles at the northern boundary, this gently sloped plot enjoys 270-degree mountain views and mature pine shelter.",
    features: [
      "270° unobstructed valley horizon",
      "Road frontage & power access",
      "Mature pine & wild cherry trees",
    ],
    images: [IMG_RIDGE_LAND, IMG_HERO_MOUNTAINS, IMG_TEA_TERRACES],
    media: [
      {
        type: "image",
        src: IMG_RIDGE_LAND,
        caption: "1.85-acre south-facing pine ridge elevation",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "270-degree mountain horizon vistas",
      },
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Surrounding organic tea slopes & wild cherry trees",
      },
      {
        type: "video",
        src: VID_ESTATE_TOUR,
        poster: IMG_RIDGE_LAND,
        caption: "Ywa Pu Ridge Land Survey Tour",
      },
    ],
    featured: true,
    status: "Active",
  },
  {
    id: "prop-4",
    slug: "station-quarter-boutique-teahouse-space",
    title: "Station Quarter Boutique Hospitality Corner",
    category: "Commercial Properties",
    location: "Station Road, Central Kalaw",
    price: 290000,
    priceUnit: "total",
    areaSize: "6,800 sq ft Plot · 4,200 sq ft Built",
    bedrooms: 6,
    bathrooms: 6,
    titleStatus: "Commercial & Hospitality License Eligible",
    agentName: "Ma Su Myat",
    agentContact: "commercial@kalawtravel.com",
    shortDescription:
      "Two-story corner timber-and-brick building perfectly positioned for a café, roastery, or six-key boutique inn.",
    description:
      "Positioned steps from Kalaw’s historic railway corridor, featuring ground-floor courtyard dining capacity for forty guests and six sunlit upper suites.",
    features: [
      "High foot-traffic heritage corner",
      "Commercial kitchen plumbing",
      "Courtyard garden seating",
    ],
    images: [IMG_HOSPITALITY_CORNER, IMG_COFFEE_ROASTERY, IMG_HERITAGE_STATION],
    media: [
      {
        type: "image",
        src: IMG_HOSPITALITY_CORNER,
        caption: "Two-story Station Road brick-and-timber corner",
      },
      {
        type: "image",
        src: IMG_COFFEE_ROASTERY,
        caption: "Ground-floor roastery & courtyard cafe layout",
      },
      {
        type: "image",
        src: IMG_HERITAGE_STATION,
        caption: "High foot-traffic heritage railway corridor",
      },
      {
        type: "video",
        src: VID_ESTATE_TOUR,
        poster: IMG_HOSPITALITY_CORNER,
        caption: "Hospitality Corner Walkthrough Video",
      },
    ],
    featured: false,
    status: "Active",
  },
];
export const INITIAL_ARTICLES = [
  {
    id: "art-1",
    slug: "a-complete-kalaw-travel-guide",
    title: "A Complete Kalaw Travel Guide: Slow Mornings Above the Mist",
    subtitle:
      "How to pace three unhurried days among Burmese pines, five-day markets, and mountain teahouses.",
    category: "Field Guide",
    author: "Thura Aung",
    publishedAt: "November 2026",
    readTime: "6 min read",
    coverImage: IMG_HERO_MOUNTAINS,
    media: [
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Sunrise cloud layer settling across Kalaw plateau",
      },
      {
        type: "image",
        src: IMG_PAGODA_VIEWPOINT,
        caption: "Early dawn walks at Thein Taung ridge",
      },
      {
        type: "image",
        src: IMG_SHAN_NOODLES,
        caption: "Morning market bowl of Shan khao swe",
      },
      {
        type: "video",
        src: VID_RIDGE_TOUR,
        poster: IMG_HERO_MOUNTAINS,
        caption: "Kalaw Field Guide Film Reel",
      },
    ],
    excerpt:
      "At 1,320 meters above sea level, Kalaw moves to an older clock—one governed by morning valley fog, woodsmoke, and the rhythm of mountain footpaths.",
    marginNote:
      "Elevation: 1,320m · Average November dawn temperature: 11°C. Pack a merino layer for sunrise ridge walks.",
    pullQuote:
      "In Kalaw, the luxury is not speed or spectacle—it is waking up to pine scent and quiet horizon.",
    paragraphs: [
      "Arriving in Kalaw after the winding ascent from the central plains feels like stepping into another season entirely. Cool air tinged with pine resin greets you at the station platform, and brick cottages peek out from behind towering hedges of blue hydrangea.",
      "Begin your first morning before seven at Thein Taung Monastery Ridge, where mist collects in the valleys like a slow river. Afterward, descend toward the central market for a steaming ceramic bowl of Shan khao swe—rice noodles tossed in golden turmeric oil, crushed peanuts, and mustard greens.",
      "Rather than rushing straight onto the long trail to Inle, dedicate an afternoon to the western escarpment around Ywa Pu. The ridge trails here wind past small family tea plots and offer unhurried conversations with growers drying green leaves in the afternoon sun.",
    ],
  },
  {
    id: "art-2",
    slug: "best-places-to-visit-in-kalaw",
    title: "Best Places to Visit in Kalaw Beyond the Main Road",
    subtitle:
      "Six quiet viewpoints, bamboo sanctuaries, and forest corridors cherished by local walkers.",
    category: "Destinations",
    author: "May Thu Khaing",
    publishedAt: "October 2026",
    readTime: "5 min read",
    coverImage: IMG_PAGODA_VIEWPOINT,
    media: [
      {
        type: "image",
        src: IMG_PAGODA_VIEWPOINT,
        caption: "Brick stupas rising beside pine silhouettes",
      },
      {
        type: "image",
        src: IMG_HNEE_PAYA,
        caption: "Ancient woven-bamboo lacquer sanctuary",
      },
      {
        type: "image",
        src: IMG_PINE_TRAIL,
        caption: "Terracotta footpaths through Myin Ma Hti",
      },
      {
        type: "video",
        src: VID_HERITAGE_WALK,
        poster: IMG_PAGODA_VIEWPOINT,
        caption: "Quiet Landmarks Visual Essay",
      },
    ],
    excerpt:
      "From the five-hundred-year-old woven Buddha of Hnee Paya to cedar-shaded monastery steps, Kalaw rewards travelers who wander on foot.",
    marginNote:
      "Walking distances from the Clock Tower range from 1.2 km (Thein Taung) to 9 km (Ywa Pu ridge).",
    pullQuote:
      "Every ridge path in Kalaw eventually leads to either a quiet stupa, a tea kettle, or a view across three valleys.",
    paragraphs: [
      "While most visitors know Kalaw as the trailhead for the three-day trek to Inle Lake, the town’s immediate perimeter holds an astonishing density of quiet places.",
      "Start with Hnee Paya, two kilometers south along a quiet lane lined with eucalyptus trees. Inside its modest hall sits an intricate Buddha sculpture woven from thin bamboo strips and sealed in ancient lacquer.",
      "Continue toward Myin Ma Hti in the late afternoon, when slant light turns the red-earth trails deep terracotta against the dark green needles of the pine canopy.",
    ],
  },
  {
    id: "art-3",
    slug: "what-to-eat-in-kalaw",
    title: "What to Eat in Kalaw: A Highland Table of Shan, Danu & Nepali Flavors",
    subtitle:
      "Where to find hand-pulled Shan noodles, warm chickpea tofu, and single-origin mountain coffee.",
    category: "Culinary Notes",
    author: "Nan Kham Seng",
    publishedAt: "October 2026",
    readTime: "4 min read",
    coverImage: IMG_SHAN_NOODLES,
    media: [
      {
        type: "image",
        src: IMG_SHAN_NOODLES,
        caption: "Turmeric broth rice noodles & mustard greens",
      },
      {
        type: "image",
        src: IMG_NEPALI_THALI,
        caption: "Historic Gurkha clay-pot thali along Market Lane",
      },
      {
        type: "image",
        src: IMG_COFFEE_ROASTERY,
        caption: "Freshly brewed single-origin Shan Arabica",
      },
      {
        type: "video",
        src: VID_CULINARY_REEL,
        poster: IMG_SHAN_NOODLES,
        caption: "Highland Table Culinary Reel",
      },
    ],
    excerpt:
      "Because Kalaw sits at the crossroads of Shan villages and historic hill-station communities, its kitchens serve some of Myanmar’s most comforting cold-weather food.",
    marginNote:
      "Don’t miss the five-day market mornings for fresh avocado, macadamia nuts, and wild mountain honey.",
    pullQuote:
      "A bowl of warm tofu nway at dawn is Kalaw’s purest expression of mountain hospitality.",
    paragraphs: [
      "Mornings in Kalaw belong to steam rising from clay pots. At corner teahouses near the market, chickpea flour is simmered into velvety warm tofu nway and ladled over rice noodles with crispy garlic oil and chili flakes.",
      "By midday, the Nepali kitchens near Market Lane fill with the aroma of cardamom, roasted cumin, and handmade momos—a culinary legacy of the Gurkha families who settled in the hills a century ago.",
      "End the afternoon at a local roastery with freshly brewed Ywangan coffee and a slice of buckwheat honey cake as the evening chill settles across the pines.",
    ],
  },
  {
    id: "art-4",
    slug: "best-time-to-visit-kalaw",
    title: "Best Time to Visit Kalaw: A Season-by-Season Almanac",
    subtitle: "Navigating crisp winter sunrises, spring wildflowers, and emerald monsoon mists.",
    category: "Travel Planning",
    author: "Thura Aung",
    publishedAt: "September 2026",
    readTime: "4 min read",
    coverImage: IMG_FOREST_RESERVE,
    media: [
      {
        type: "image",
        src: IMG_FOREST_RESERVE,
        caption: "Northern watershed forest in cool winter light",
      },
      {
        type: "image",
        src: IMG_TEA_TERRACES,
        caption: "Emerald monsoon greenery across Ywa Pu tea slopes",
      },
      {
        type: "image",
        src: IMG_HERO_MOUNTAINS,
        caption: "Clear November trekking horizon",
      },
      {
        type: "video",
        src: VID_RIDGE_TOUR,
        poster: IMG_FOREST_RESERVE,
        caption: "Seasonal Weather & Ridges Reel",
      },
    ],
    excerpt:
      "Every season paints Kalaw differently—from clear November skies ideal for trekking to lush August valleys draped in dramatic cloud.",
    marginNote:
      "Peak trekking clarity: November–February. Quietest boutique stay rates: May–September.",
    pullQuote:
      "Even in the warm months of April, Kalaw’s pine shade keeps evenings cool enough for a wool shawl.",
    paragraphs: [
      "November through February marks Kalaw’s classic cool season. Days stay crisp and golden around 20°C, while night temperatures drop near 8°C—making hearth fires and wool sweaters part of the charm.",
      "March and April offer an escape from lowland heat, with blooming mountain orchids and clear ridges for early-morning photography before afternoon haze gathers.",
      "Between June and September, brief mountain showers transform the hills into deep emerald, making it an underrated season for writers and slow-stay residents.",
    ],
  },
];
