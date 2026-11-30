/** Top-level pages shown in the header, mobile menu and the home page tiles. */
export const mainNav = [
  {
    label: "Destinations",
    key: "destinations",
    to: "/destinations",
  },
  {
    label: "This month",
    to: "/this-month",
  },
  {
    label: "Stays",
    key: "stays",
    to: "/stays",
  },
  {
    label: "Festivals",
    to: "/festivals",
  },
  {
    label: "About",
    to: "/about",
  },
  {
    label: "Land",
    to: "/land-sales",
  },
];
export const travelNav = [
  {
    label: "Explore",
    key: "explore",
    to: "/explore",
  },
  {
    label: "Experiences",
    key: "experiences",
    to: "/experiences",
  },
  {
    label: "Dining",
    key: "dining",
    to: "/dining",
  },
  {
    label: "Rentals",
    key: "rentals",
    to: "/rentals",
  },
  {
    label: "Real estate",
    key: "realEstate",
    to: "/real-estate",
  },
  {
    label: "Journal",
    key: "journal",
    to: "/journal",
  },
];
const pages = [...mainNav, ...travelNav];
export const headerNav = [
  "/explore",
  "/destinations",
  "/stays",
  "/experiences",
  "/dining",
  "/rentals",
  "/real-estate",
].map((to) => pages.find((item) => item.to === to));
export const additionalNav = pages.filter((item) => !headerNav.includes(item));

/** Old home-page section anchors (#explore etc.) now live on their own pages. */
export const legacySectionRedirects = {
  explore: "/destinations",
  stories: "/destinations",
  "seasonal-events": "/this-month",
  stays: "/stays",
  festivals: "/festivals",
  services: "/about",
  "land-sales": "/land-sales",
};
