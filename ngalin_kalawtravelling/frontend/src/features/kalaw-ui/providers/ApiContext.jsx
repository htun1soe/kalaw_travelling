import { createContext, useContext, useMemo } from "react";
import { sampleCatalog, sampleReviews } from "../data/sampleData.js";
const ApiContext = createContext(null);
async function unavailable() {
  throw new Error("This service is currently unavailable. Please try again later.");
}
const actionNames = [
  "submitBookingRequest",
  "fetchBookings",
  "updateBookingStatus",
  "loginAccount",
  "registerAccount",
  "toggleFavoriteRemote",
  "updateUserProfile",
  "createPropertyListing",
  "createDestination",
  "createStay",
  "createExperience",
  "createRestaurant",
  "createRental",
  "createArticle",
  "deleteCatalogItem",
  "fetchUsers",
  "submitPlaceReview",
  "markReviewHelpful",
];
const unconfiguredActions = Object.fromEntries(actionNames.map((name) => [name, unavailable]));
export function KalawApiProvider({
  children,
  api,
  catalog = sampleCatalog,
  reviews = sampleReviews,
}) {
  const services = useMemo(
    () => ({
      ...unconfiguredActions,
      fetchCatalog: async () => catalog,
      fetchReviews: async () => reviews,
      logout: async () => {},
      ...api,
    }),
    [api, catalog, reviews],
  );
  return <ApiContext.Provider value={services}>{children}</ApiContext.Provider>;
}
export function useKalawApi() {
  const services = useContext(ApiContext);
  if (!services) throw new Error("Wrap travel pages in KalawProvider.");
  return services;
}
