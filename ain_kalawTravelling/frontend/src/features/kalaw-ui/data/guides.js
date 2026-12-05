import { kalawImage as photo } from "./guideImages.js";
export const hotels = [
  {
    id: "fairyland",
    name: "Fairyland",
    style: "fairyland",
    location: "Pine forest · Kalaw",
    description:
      "A nature-first hideaway with pine air, flower paths, and quiet views over the hills. Browse the garden, trail, and sunrise scenes around Fairyland.",
    images: [
      "fairyland.jpg",
      "fairyland-garden.jpg",
      "fairyland-flowers.jpg",
      "fairyland-house.jpg",
      "fairyland-trail.jpg",
      "fairyland-sunrise.jpg",
    ].map(photo),
  },
  {
    id: "blue-mountain",
    name: "Blue Mountain",
    style: "blue-mountain",
    location: "Garden stay · Kalaw",
    description:
      "A leafy garden retreat with mountain scenery and comfortable rooms. Take a closer look at the grounds, courtyard, and room before planning your stay.",
    images: [
      "blue-mountain-garden.jpg",
      "blue-mountain-courtyard.jpg",
      "blue-mountain-view.jpg",
      "blue-mountain-room.jpg",
    ].map(photo),
  },
];
const festivalPages = [
  [
    "Tazaungdaing Festival",
    "TAUNGGYI · NOVEMBER",
    "A sky filled with light",
    "Join Shan State’s best-known festival season as hot-air balloons and fireworks brighten the night. The celebration is full of energy, craft, and community pride.",
    "tazaungdaing-festival.jpg",
  ],
  [
    "Shan New Year",
    "SHAN STATE · NOVEMBER — DECEMBER",
    "Welcome the Shan New Year",
    "Celebrate a new year with Shan traditions, music, shared meals, and a warm sense of community.",
    "local-culture.jpg",
  ],
  [
    "Thadingyut Festival of Lights",
    "MYANMAR · OCTOBER",
    "A season of glowing lights",
    "Pagodas, homes, and streets glow as families gather for Myanmar’s Festival of Lights.",
    "thadingyut-festival.jpg",
  ],
  [
    "Thingyan Water Festival",
    "MYANMAR · APRIL",
    "Celebrate the water festival",
    "Welcome the traditional New Year with music, water festivities, and community celebrations.",
    "thingyan-festival.jpg",
  ],
  [
    "Highland flower season",
    "KALAW · DECEMBER — FEBRUARY",
    "Follow the flowers",
    "Take cool-weather walks and enjoy seasonal blooms along the highland trails.",
    "cherry-blossom.jpg",
  ],
  [
    "Green-season trails",
    "KALAW · JUNE — SEPTEMBER",
    "The hills turn vivid green",
    "Explore forest paths and vibrant green hills during the rainy months.",
    "highlands.png",
  ],
].map(([title, label, heading, description, image]) => ({
  type: "festival",
  title,
  label,
  heading,
  description,
  image: photo(image),
  alt: title,
}));
const photoPages = [
  [
    "The crescent viewpoint",
    "KALAW VIEWPOINT",
    "A view worth the climb",
    "Take in the mountain panorama from Kalaw’s iconic crescent lookout.",
    "viewpoint.jpg",
  ],
  [
    "Above the morning mist",
    "SEA OF CLOUDS",
    "Let the clouds drift by",
    "Look over a sea of clouds and layered hills from a peaceful highland lookout.",
    "cloud-sea.jpg",
  ],
  [
    "A garden in the Shan hills",
    "HILLSIDE GARDEN",
    "Green lines across the hillside",
    "Follow curved garden terraces around the pond and pause among seasonal flowers.",
    "flower-hills.jpg",
  ],
  [
    "Kalaw Clock Tower",
    "TOWN LANDMARK",
    "A familiar landmark",
    "See the brick clock tower at the heart of town, framed by the streets and gardens of Kalaw.",
    "clock-tower.jpg",
  ],
  [
    "Fairyland campsite",
    "PINE FOREST ESCAPE",
    "Wake above the clouds",
    "Find a quiet forest camp among the pines, with wide highland skies all around.",
    "fairyland.jpg",
  ],
  [
    "Mount Ohsi (Ozi Mountain)",
    "MOUNT OHSI · KALAW",
    "A highland lookout above Kalaw",
    "Explore Mount Ohsi with a small gallery of nearby Kalaw mountain scenery and viewpoints.",
    "cloud-sea.jpg",
  ],
].map(([title, label, heading, description, image]) => ({
  type: "photo",
  title,
  label,
  heading,
  description,
  image: photo(image),
  alt: title,
}));
const ohsiPage = photoPages[5];
if (ohsiPage) {
  ohsiPage.gallery = [
    "cloud-sea.jpg",
    "mountain.png",
    "highlands.png",
    "viewpoint.jpg",
    "scenery.jpg",
  ].map(photo);
  ohsiPage.galleryNote = "Nearby Kalaw mountain scenery";
}
export const experiencePages = {
  pagodas: {
    type: "garden",
    label: "PAGODAS & HERITAGE",
    sectionLabel: "01 — PLACES OF QUIET WONDER",
    actionLabel: "Browse the gallery",
    heading: "Stories in every detail",
    title: "Pagodas to wonder at",
    description:
      "Explore Myanmar’s remarkable pagodas, from Kakku’s quiet rows of stupas to Pindaya’s sacred caves. Take time to notice the details, stories, and calm of each place.",
    image: photo("pindaya-pagoda.jpg"),
    alt: "Pindaya Pagoda and its surrounding hills",
    places: [
      {
        title: "Pindaya Pagoda",
        label: "PINDAYA · SHAN STATE",
        description:
          "Discover the sacred cave chambers, Buddha images, and peaceful pagoda grounds at Pindaya.",
        gallery: [
          "pindaya-pagoda.jpg",
          "pindaya-pagoda-2.jpg",
          "pindaya-pagoda-3.jpg",
          "pindaya-pagoda-4.jpg",
          "pindaya-pagoda-5.jpg",
        ].map(photo),
      },
      {
        title: "Kakku Pagoda",
        label: "KAKKU · SHAN STATE",
        description:
          "Walk among Kakku’s remarkable rows of ancient stupas and take in the quiet of this sacred site.",
        gallery: ["kakku-pagoda.jpg"].map(photo),
      },
    ],
    highlights: [
      "Explore Pindaya’s sacred cave chambers",
      "Notice the details in Kakku’s ancient stupas",
      "Visit pagodas with respect",
    ],
  },
  "highland-trails": {
    type: "trail",
    label: "OUTDOORS · KALAW",
    sectionLabel: "01 — THE LONG WAY ROUND",
    actionLabel: "Explore the trail",
    heading: "Take the long way round",
    title: "Follow the green road",
    description:
      "Leave the busy streets behind and follow pine-scented paths through farmland and open highland views. Stop for a tea, take the scenic turn, and let the trail set the pace.",
    image: photo("fairyland.jpg"),
    alt: "Pine trees and campsite at Fairyland in Kalaw",
    places: [
      {
        title: "Mount Ohsi",
        label: "A WALK ABOVE KALAW",
        description:
          "Follow the mountain road to Ohsi for cool air, forest scenery, and broad views across the Shan hills.",
        gallery: [
          "ohsi-mountain.jpg",
          "ohsi-mountain-1.jpg",
          "ohsi-mountain-2.jpg",
          "ohsi-mountain-3.jpg",
          "ohsi-mountain-4.jpg",
          "ohsi-mountain-5.jpg",
          "ohsi-mountain-6.jpg",
          "ohsi-mountain-7.jpg",
        ].map(photo),
      },
      {
        title: "Main Maye Mountain",
        label: "HIGHLAND LANDMARK",
        description:
          "Take a closer look at Main Maye Mountain and its striking rock formations rising above the surrounding hills.",
        gallery: ["main-maye-mountain.jpg", "hero-main-maye-mountain.jpg"].map(photo),
      },
    ],
    highlights: ["Pine forest walks", "Open Shan highland views", "Easygoing day trips"],
  },
  "local-life": {
    type: "market",
    label: "TOWN & TASTE · KALAW",
    sectionLabel: "01 — LOCAL LIFE, AT ITS OWN PACE",
    actionLabel: "Explore local flavors",
    heading: "A morning at Myoma Market",
    title: "A taste of local life",
    description:
      "Follow the colors and aromas through Kalaw Myoma Market. Fresh fruit, flowers, and local ingredients fill the stalls while the town starts its day.",
    image: photo("market.jpg"),
    alt: "Fresh fruit and vegetables at Kalaw Myoma Market",
    places: [
      {
        title: "A morning at the local zay",
        label: "KALAW MYOMA MARKET · LOCAL ZAY",
        description:
          "A visit to the local zay offers a close look at Kalaw’s flavors and everyday rhythms. Browse stalls of fresh vegetables, fruit, and herbs, and take time for the small conversations that make the market feel like the heart of town.",
        gallery: [
          "local-zay-0.jpg",
          "local-zay-1.jpg",
          "local-zay-2.jpg",
          "local-zay-3.jpg",
          "local-zay-4.jpg",
          "local-zay-5.jpg",
          "local-zay-6.jpg",
          "local-zay-7.jpg",
          "local-zay-kalaw.jpg",
        ].map(photo),
      },
    ],
    highlights: [
      "Fresh seasonal produce",
      "Local ingredients and snacks",
      "The everyday rhythm of town",
    ],
  },
  "hillside-gardens": {
    type: "garden",
    label: "HILLSIDE NATURE · KALAW",
    sectionLabel: "01 — A QUIETER KALAW",
    actionLabel: "Explore the gardens",
    heading: "A little room to breathe",
    title: "A slower side of the hills",
    description:
      "Curved terraces, flowers, and a quiet pond make this a lovely place to slow down. Wander between the garden paths and find a peaceful corner for the view.",
    image: photo("flower-hills.jpg"),
    alt: "Curving green terraces around a pond in the hills",
    highlights: ["Terraced garden paths", "Seasonal blooms", "A still pond and hillside views"],
  },
  hotel: {
    type: "hotels",
    label: "STAYS IN KALAW",
    heading: "Find your own kind of highland stay",
    title: "Fairyland & Blue Mountain",
    description:
      "Explore two stays in Kalaw, browse their photo galleries, and choose the setting that feels right for your trip.",
  },
};
festivalPages.forEach((page, index) => {
  experiencePages[`festival-${index + 1}`] = page;
});
photoPages.forEach((page, index) => {
  experiencePages[`photo-spot-${index + 1}`] = page;
});
export function getExperiencePage(slug) {
  return Object.prototype.hasOwnProperty.call(experiencePages, slug)
    ? experiencePages[slug]
    : undefined;
}
