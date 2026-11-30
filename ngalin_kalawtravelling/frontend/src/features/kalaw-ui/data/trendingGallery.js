import {
  IMG_CEDAR_CABINS,
  IMG_HERITAGE_STATION,
  IMG_PAGODA_VIEWPOINT,
  IMG_PINE_TRAIL,
  IMG_SHAN_NOODLES,
  IMG_VERANDA_DINING,
} from "./catalog.js";

export const trendingGalleryPhotos = [
  {
    src: new URL("../assets/images/cloud-sea-dawn.jpg", import.meta.url).href,
    title: "Mornings above the clouds",
    alt: "Sunrise over a sea of clouds between pine-covered hills",
    position: "30% center",
  },
  {
    src: IMG_PINE_TRAIL,
    title: "Pine forest trails",
    alt: "A sunlit path winding through tall pine trees",
  },
  {
    src: IMG_PAGODA_VIEWPOINT,
    title: "Highland pagodas",
    alt: "Golden pagodas overlooking misty mountains",
  },
  {
    src: IMG_SHAN_NOODLES,
    title: "A taste of Shan State",
    alt: "Shan noodles and tea ready to share",
  },
  {
    src: IMG_HERITAGE_STATION,
    title: "Kalaw railway station",
    alt: "The heritage railway station surrounded by greenery",
  },
  {
    src: IMG_CEDAR_CABINS,
    title: "A stay among the pines",
    alt: "Cedar cabins nestled among pine trees",
  },
  {
    src: IMG_VERANDA_DINING,
    title: "Slow afternoons",
    alt: "An open-air restaurant veranda set for a meal",
  },
  {
    src: new URL("../assets/images/festival-balloons-night.jpg", import.meta.url).href,
    title: "Festival lights",
    alt: "Illuminated hot-air balloons lighting up the night sky",
  },
];
