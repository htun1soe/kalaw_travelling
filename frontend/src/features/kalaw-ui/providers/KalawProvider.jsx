import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "motion/react";
import { KalawApiProvider, useKalawApi } from "./ApiContext.jsx";
import { KalawTheme } from "../components/common/KalawTheme.jsx";
import { INITIAL_REVIEWS, localizeReview } from "../data/reviews.js";
import { TRANSLATIONS } from "../i18n/translations.js";
import {
  localizeArticle,
  localizeDestination,
  localizeExperience,
  localizeModalItem,
  localizeProperty,
  localizeRental,
  localizeRestaurant,
  localizeStay,
} from "../i18n/catalogTranslations.js";
const AppContext = createContext(undefined);
const EMPTY_PLAN = [];
function normalizeUser(user) {
  return user
    ? {
        ...user,
        favorites: Array.isArray(user.favorites) ? user.favorites : [],
      }
    : null;
}
function readStoredJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : fallback;
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
}
function writeStoredJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Changes remain available in memory for the current session.
  }
}
export function KalawProvider({ children, api, catalog, reviews, ...props }) {
  return (
    <KalawApiProvider api={api} catalog={catalog} reviews={reviews}>
      <KalawStateProvider {...props}>{children}</KalawStateProvider>
    </KalawApiProvider>
  );
}
function KalawStateProvider({
  children,
  user: initialUser = null,
  onUserChange,
  language,
  onLanguageChange,
  initialTripPlan = EMPTY_PLAN,
  persistState = false,
  storagePrefix = "kalaw-ui",
  themeProps,
}) {
  const {
    fetchCatalog,
    fetchReviews,
    loginAccount,
    registerAccount,
    logout,
    getSession,
    markReviewHelpful,
    submitPlaceReview,
    toggleFavoriteRemote,
    updateUserProfile,
  } = useKalawApi();
  const [lang, setLang] = useState(TRANSLATIONS[language] ? language : "en");
  const [user, setUser] = useState(() => normalizeUser(initialUser));
  const [accountLoading, setAccountLoading] = useState(Boolean(getSession));
  const [localFavorites, setLocalFavorites] = useState([]);
  const [tripPlan, setTripPlan] = useState(initialTripPlan);
  const [storageReady, setStorageReady] = useState(false);
  const changeLanguage = useCallback(
    (nextLanguage) => {
      if (!TRANSLATIONS[nextLanguage]) return;
      setLang(nextLanguage);
      onLanguageChange?.(nextLanguage);
    },
    [onLanguageChange],
  );
  const toggleLang = useCallback(
    () => changeLanguage(lang === "en" ? "my" : "en"),
    [lang, changeLanguage],
  );
  useEffect(() => {
    if (language && TRANSLATIONS[language]) setLang(language);
  }, [language]);
  useEffect(() => {
    if (persistState) {
      try {
        const saved = localStorage.getItem(storagePrefix + ":language");
        if (!language && TRANSLATIONS[saved]) setLang(saved);
      } catch {
        // Browser preferences remain in memory when storage is unavailable.
      }
      setLocalFavorites(readStoredJson(storagePrefix + ":favorites", []));
      setTripPlan(readStoredJson(storagePrefix + ":trip-plan", initialTripPlan));
    }
    setStorageReady(true);
  }, [persistState, storagePrefix]);
  useEffect(() => {
    if (storageReady && persistState) {
      try {
        localStorage.setItem(storagePrefix + ":language", lang);
      } catch {
        /* The preference remains available in memory. */
      }
    }
  }, [lang, storageReady, persistState, storagePrefix]);
  useEffect(() => {
    setUser(normalizeUser(initialUser));
    if (initialUser || !getSession) {
      setAccountLoading(false);
      return;
    }
    let active = true;
    setAccountLoading(true);
    getSession()
      .then(
        (session) => {
          if (active) setUser(normalizeUser(session?.user ?? session));
        },
        () => {
          if (active) setUser(null);
        },
      )
      .finally(() => {
        if (active) setAccountLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialUser, getSession]);
  function applyUser(account) {
    const normalized = normalizeUser(account);
    setUser(normalized);
    onUserChange?.(normalized);
    return normalized;
  }
  const t = TRANSLATIONS[lang];
  const [rawDestinations, setRawDestinations] = useState([]);
  const [rawStays, setRawStays] = useState([]);
  const [rawExperiences, setRawExperiences] = useState([]);
  const [rawRestaurants, setRawRestaurants] = useState([]);
  const [rawRentals, setRawRentals] = useState([]);
  const [rawProperties, setRawProperties] = useState([]);
  const [rawArticles, setRawArticles] = useState([]);
  const [rawReviews, setRawReviews] = useState(INITIAL_REVIEWS);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [isOfflineFallback, setIsOfflineFallback] = useState(false);
  const refreshCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const [data, fetchedReviews] = await Promise.all([fetchCatalog(), fetchReviews()]);
      setRawDestinations(Array.isArray(data?.destinations) ? data.destinations : []);
      setRawStays(Array.isArray(data?.stays) ? data.stays : []);
      setRawExperiences(Array.isArray(data?.experiences) ? data.experiences : []);
      setRawRestaurants(Array.isArray(data?.restaurants) ? data.restaurants : []);
      setRawRentals(Array.isArray(data?.rentals) ? data.rentals : []);
      setRawProperties(Array.isArray(data?.properties) ? data.properties : []);
      setRawArticles(Array.isArray(data?.articles) ? data.articles : []);
      setRawReviews(Array.isArray(fetchedReviews) ? fetchedReviews : []);
      setIsOfflineFallback(Boolean(data?.isOfflineFallback));
    } finally {
      setCatalogLoading(false);
    }
  }, [fetchCatalog, fetchReviews]);
  useEffect(() => {
    void refreshCatalog().catch(() => setIsOfflineFallback(true));
  }, [refreshCatalog]);
  const destinations = useMemo(
    () => rawDestinations.map((item) => localizeDestination(item, lang)),
    [rawDestinations, lang],
  );
  const stays = useMemo(() => rawStays.map((item) => localizeStay(item, lang)), [rawStays, lang]);
  const experiences = useMemo(
    () => rawExperiences.map((item) => localizeExperience(item, lang)),
    [rawExperiences, lang],
  );
  const restaurants = useMemo(
    () => rawRestaurants.map((item) => localizeRestaurant(item, lang)),
    [rawRestaurants, lang],
  );
  const rentals = useMemo(
    () => rawRentals.map((item) => localizeRental(item, lang)),
    [rawRentals, lang],
  );
  const properties = useMemo(
    () => rawProperties.map((item) => localizeProperty(item, lang)),
    [rawProperties, lang],
  );
  const articles = useMemo(
    () => rawArticles.map((item) => localizeArticle(item, lang)),
    [rawArticles, lang],
  );
  const reviews = useMemo(
    () => rawReviews.map((rev) => localizeReview(rev, lang)),
    [rawReviews, lang],
  );
  const addPlaceReview = useCallback(
    async (payload) => {
      const created = await submitPlaceReview(payload);
      setRawReviews((prev) => [created, ...prev]);
      return created;
    },
    [submitPlaceReview],
  );
  const markHelpfulReview = useCallback(
    async (reviewId) => {
      const updated = await markReviewHelpful(reviewId);
      setRawReviews((prev) => prev.map((r) => (r.id === reviewId ? updated : r)));
    },
    [markReviewHelpful],
  );
  useEffect(() => {
    if (storageReady && persistState) writeStoredJson(storagePrefix + ":trip-plan", tripPlan);
  }, [tripPlan, storageReady, persistState, storagePrefix]);
  useEffect(() => {
    if (storageReady && persistState) writeStoredJson(storagePrefix + ":favorites", localFavorites);
  }, [localFavorites, storageReady, persistState, storagePrefix]);
  const signIn = async (email) => {
    const response = await loginAccount(email);
    return applyUser(response.user);
  };
  const register = async (name, email, role) => {
    const response = await registerAccount({
      name,
      email,
      role,
    });
    return applyUser(response.user);
  };
  const signOut = () => {
    applyUser(null);
    void logout().catch(() => {});
  };
  const updateProfile = async (updates) => {
    if (user) applyUser(await updateUserProfile(user.id, updates));
  };
  const toggleFavorite = async (itemId) => {
    if (user) {
      applyUser(await toggleFavoriteRemote(user.id, itemId));
      return;
    }
    setLocalFavorites((previous) =>
      previous.includes(itemId) ? previous.filter((id) => id !== itemId) : [...previous, itemId],
    );
  };
  const isFavorite = (itemId) => {
    if (user) return user.favorites.includes(itemId);
    return localFavorites.includes(itemId);
  };
  const addToTripPlan = (item) => {
    setTripPlan((prev) => [
      ...prev,
      {
        ...item,
        id: `tp-${globalThis.crypto?.randomUUID?.() ?? Date.now()}`,
      },
    ]);
  };
  const removeFromTripPlan = (id) => {
    setTripPlan((prev) => prev.filter((item) => item.id !== id));
  };
  const clearTripPlan = () => {
    setTripPlan([]);
  };
  const [rawActiveModal, setRawActiveModal] = useState(null);
  const [rawGalleryState, setRawGalleryState] = useState(null);
  const [activeTripNav, setActiveTripNav] = useState(null);
  const [isLiveNavOpen, setIsLiveNavOpen] = useState(false);
  const startVisitNavigation = useCallback((destinationId, options) => {
    setRawActiveModal(null);
    setRawGalleryState(null);
    setActiveTripNav((prev) => ({
      destinationId,
      originId: options?.originId || prev?.originId || "hub-clock-tower",
      travelMode: options?.travelMode || prev?.travelMode || "DRIVING",
      distanceText: "...",
      durationText: "...",
      currentInstruction: "",
      stepIdx: 0,
      totalSteps: 0,
    }));
    setIsLiveNavOpen(true);
  }, []);
  const updateActiveTripNav = useCallback((patch) => {
    setActiveTripNav((prev) =>
      prev
        ? {
            ...prev,
            ...patch,
          }
        : prev,
    );
  }, []);
  const openLiveNav = useCallback(() => {
    setIsLiveNavOpen(true);
  }, []);
  const minimizeLiveNav = useCallback(() => {
    setIsLiveNavOpen(false);
  }, []);
  const stopVisitNavigation = useCallback(() => {
    setIsLiveNavOpen(false);
    setActiveTripNav(null);
  }, []);
  const activeModal = useMemo(() => {
    if (!rawActiveModal) return null;
    switch (rawActiveModal.kind) {
      case "destination": {
        const found = destinations.find((d) => d.id === rawActiveModal.data.id);
        return found
          ? {
              kind: "destination",
              data: found,
            }
          : localizeModalItem(rawActiveModal, lang);
      }
      case "stay": {
        const found = stays.find((s) => s.id === rawActiveModal.data.id);
        return found
          ? {
              kind: "stay",
              data: found,
            }
          : localizeModalItem(rawActiveModal, lang);
      }
      case "experience": {
        const found = experiences.find((e) => e.id === rawActiveModal.data.id);
        return found
          ? {
              kind: "experience",
              data: found,
            }
          : localizeModalItem(rawActiveModal, lang);
      }
      case "restaurant": {
        const found = restaurants.find((r) => r.id === rawActiveModal.data.id);
        return found
          ? {
              kind: "restaurant",
              data: found,
            }
          : localizeModalItem(rawActiveModal, lang);
      }
      case "rental": {
        const found = rentals.find((r) => r.id === rawActiveModal.data.id);
        return found
          ? {
              kind: "rental",
              data: found,
            }
          : localizeModalItem(rawActiveModal, lang);
      }
      case "property": {
        const found = properties.find((p) => p.id === rawActiveModal.data.id);
        return found
          ? {
              kind: "property",
              data: found,
            }
          : localizeModalItem(rawActiveModal, lang);
      }
      case "article": {
        const found = articles.find((a) => a.id === rawActiveModal.data.id);
        return found
          ? {
              kind: "article",
              data: found,
            }
          : localizeModalItem(rawActiveModal, lang);
      }
    }
  }, [
    rawActiveModal,
    destinations,
    stays,
    experiences,
    restaurants,
    rentals,
    properties,
    articles,
    lang,
  ]);
  const openItemModal = useCallback((item) => {
    setRawGalleryState(null);
    setRawActiveModal(item);
  }, []);
  const closeItemModal = useCallback(() => {
    setRawActiveModal(null);
  }, []);
  const galleryState = useMemo(() => {
    if (!rawGalleryState) return null;
    if (!rawGalleryState.item) return rawGalleryState;
    const item = rawGalleryState.item;
    let localizedTitle = rawGalleryState.title;
    let localizedMedia = rawGalleryState.media;
    if (item.kind === "destination") {
      const found = destinations.find((d) => d.id === item.data.id);
      if (found) {
        localizedTitle = found.name;
        localizedMedia = found.media || localizedMedia;
      }
    } else if (item.kind === "stay") {
      const found = stays.find((s) => s.id === item.data.id);
      if (found) {
        localizedTitle = found.name;
        localizedMedia = found.media || localizedMedia;
      }
    } else if (item.kind === "experience") {
      const found = experiences.find((e) => e.id === item.data.id);
      if (found) {
        localizedTitle = found.title;
        localizedMedia = found.media || localizedMedia;
      }
    } else if (item.kind === "restaurant") {
      const found = restaurants.find((r) => r.id === item.data.id);
      if (found) {
        localizedTitle = found.name;
        localizedMedia = found.media || localizedMedia;
      }
    } else if (item.kind === "rental") {
      const found = rentals.find((r) => r.id === item.data.id);
      if (found) {
        localizedTitle = found.name;
        localizedMedia = found.media || localizedMedia;
      }
    } else if (item.kind === "property") {
      const found = properties.find((p) => p.id === item.data.id);
      if (found) {
        localizedTitle = found.title;
        localizedMedia = found.media || localizedMedia;
      }
    } else if (item.kind === "article") {
      const found = articles.find((a) => a.id === item.data.id);
      if (found) {
        localizedTitle = found.title;
        localizedMedia = found.media || localizedMedia;
      }
    }
    return {
      ...rawGalleryState,
      title: localizedTitle,
      media: localizedMedia,
      item: localizeModalItem(item, lang),
    };
  }, [
    rawGalleryState,
    destinations,
    stays,
    experiences,
    restaurants,
    rentals,
    properties,
    articles,
    lang,
  ]);
  const openGallery = useCallback((title, media, initialIndex = 0, subtitle, item) => {
    setRawGalleryState({
      title,
      media,
      initialIndex,
      subtitle,
      item,
    });
  }, []);
  const closeGallery = useCallback(() => {
    setRawGalleryState(null);
  }, []);
  return (
    <AppContext.Provider
      value={{
        lang,
        setLang: changeLanguage,
        toggleLang,
        t,
        user,
        accountLoading,
        destinations,
        stays,
        experiences,
        restaurants,
        rentals,
        properties,
        articles,
        reviews,
        catalogLoading,
        isOfflineFallback,
        tripPlan,
        localFavorites,
        refreshCatalog,
        addPlaceReview,
        markHelpfulReview,
        signIn,
        register,
        signOut,
        updateProfile,
        toggleFavorite,
        isFavorite,
        addToTripPlan,
        removeFromTripPlan,
        clearTripPlan,
        activeModal,
        openItemModal,
        closeItemModal,
        galleryState,
        openGallery,
        closeGallery,
        activeTripNav,
        isLiveNavOpen,
        startVisitNavigation,
        updateActiveTripNav,
        openLiveNav,
        minimizeLiveNav,
        stopVisitNavigation,
      }}
    >
      <MotionConfig reducedMotion="user">
        <KalawTheme {...themeProps} language={lang}>
          {children}
        </KalawTheme>
      </MotionConfig>
    </AppContext.Provider>
  );
}
export function useKalaw() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useKalaw must be used inside KalawProvider");
  return ctx;
}
