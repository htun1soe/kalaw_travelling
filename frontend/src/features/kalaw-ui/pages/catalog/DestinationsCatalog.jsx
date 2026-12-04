import { useEffect, useMemo, useState } from "react";
import { useSearch } from "../../navigation/NavigationProvider.jsx";
import { ArrowRight, Navigation, Search } from "lucide-react";
import {
  CardMediaCarousel,
  resolveMediaList,
} from "../../components/catalog/CardMediaCarousel.jsx";
import { FavoriteButton } from "../../components/catalog/FavoriteButton.jsx";
import { PlaceReviewsSection } from "../../components/sections/PlaceReviewsSection.jsx";
import { PlacesNavigationMap } from "../../components/maps/ClientMaps.jsx";
import { useKalaw } from "../../providers/KalawProvider.jsx";
const CATEGORIES = [
  "All",
  "Nature & Mountains",
  "Viewpoints",
  "Cultural Attractions",
  "Pagodas & Religious Sites",
  "Hiking & Trekking",
  "Hidden Gems",
];
export const DestinationsPage = () => {
  const { destinations, catalogLoading, openItemModal, startVisitNavigation, t } = useKalaw();
  const requestedDestination = useSearch({
    strict: false,
    select: (search) => search.navigate,
  });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [navTargetId, setNavTargetId] = useState(() => requestedDestination || "dest-1");
  useEffect(() => {
    const param = requestedDestination;
    if (param) {
      setNavTargetId(param);
    }
  }, [requestedDestination]);
  const handleNavigatePlace = (id) => {
    setNavTargetId(id);
    const el = document.getElementById("places-navigator");
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = destinations.filter((d) => {
      const catMatch = selectedCategory === "All" || d.category === selectedCategory;
      const textMatch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [destinations, selectedCategory, query, sortBy]);
  return (
    <section
      id="destination-catalog"
      className="catalog-content pt-16 pb-24 max-w-[1360px] mx-auto px-6 md:px-10 space-y-12"
    >
      <div className="max-w-3xl space-y-4 pb-8 border-b border-catalog-brass/30">
        <p className="text-xs uppercase tracking-[0.2em] text-catalog-brass font-medium">
          {t.pages.destAtlas}
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-catalog-forest headline-balance">
          {t.pages.destTitle}
        </h2>
        <p className="text-base text-catalog-charcoal/80 leading-relaxed">{t.pages.destDesc}</p>
      </div>

      {/* Interactive Plateau Navigation System */}
      <PlacesNavigationMap initialDestinationId={navTargetId} anchorId="places-navigator" />

      {/* Filter & Search Bar */}
      <div className="py-6 border-t border-b border-catalog-brass/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${selectedCategory === cat ? "bg-catalog-forest text-catalog-alabaster" : "text-catalog-charcoal/80 hover:bg-catalog-sand/50"}`}
            >
              {t.categories[cat] || cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-catalog-olive absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`${t.nav.searchBtn}...`}
              className="pl-9 pr-3 py-2 bg-catalog-alabaster border border-catalog-sand text-xs text-catalog-charcoal focus:outline-none focus:border-catalog-forest"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort destinations"
            className="px-3 py-2 bg-catalog-alabaster border border-catalog-sand text-xs text-catalog-charcoal focus:outline-none focus:border-catalog-forest"
          >
            <option value="featured">Curated Order</option>
            <option value="name">Alphabetical</option>
          </select>
        </div>
      </div>

      {catalogLoading ? (
        <div className="py-20 text-center text-sm text-catalog-olive">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <p className="font-serif text-2xl text-catalog-forest">
            No destinations match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="px-4 py-2 bg-catalog-forest text-catalog-alabaster text-xs font-medium rounded-sm cursor-pointer"
          >
            {t.actions.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((dest) => (
            <article
              key={dest.id}
              className="group flex flex-col bg-catalog-alabaster border border-catalog-brass/25 p-4 transition-colors hover:border-catalog-brass/60"
            >
              <CardMediaCarousel
                title={dest.name}
                subtitle={`${t.categories[dest.category] || dest.category} · ${dest.location}`}
                media={resolveMediaList(dest.media, [dest.image], dest.name)}
                aspectClass="aspect-[4/3]"
                onOpenInfo={() =>
                  openItemModal({
                    kind: "destination",
                    data: dest,
                  })
                }
                modalItem={{
                  kind: "destination",
                  data: dest,
                }}
                topRightOverlay={<FavoriteButton itemId={dest.id} compact />}
              />
              <div className="pt-4 space-y-2 flex-1 flex flex-col">
                <p className="text-xs text-catalog-olive">
                  {t.categories[dest.category] || dest.category} · {dest.location} ·{" "}
                  <span className="tabular-nums">{dest.elevation}</span>
                </p>
                <h2 className="font-serif text-2xl text-catalog-forest">
                  <button
                    type="button"
                    onClick={() =>
                      openItemModal({
                        kind: "destination",
                        data: dest,
                      })
                    }
                    className="text-left group-hover:text-catalog-brass transition-colors cursor-pointer"
                  >
                    {dest.name}
                  </button>
                </h2>
                <p className="text-sm text-catalog-charcoal/80 leading-relaxed flex-1">
                  {dest.shortDescription}
                </p>
                <div className="pt-3 border-t border-catalog-brass/20 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openItemModal({
                        kind: "destination",
                        data: dest,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-catalog-forest hover:text-catalog-brass cursor-pointer"
                  >
                    <span>{t.home.readGuide}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleNavigatePlace(dest.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-catalog-brass/45 text-[11px] font-medium text-catalog-forest hover:border-catalog-brass transition-colors rounded-sm cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.actions.navigateHere}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startVisitNavigation(dest.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-catalog-forest text-catalog-alabaster hover:bg-catalog-brass text-[11px] font-medium transition-colors rounded-sm cursor-pointer whitespace-nowrap"
                    >
                      <Navigation className="w-3 h-3 text-catalog-brass-light" />
                      <span>{t.actions.visitPlace}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Traveler Experiences & Goal Guidance */}
      <section className="pt-12 border-t border-catalog-brass/30">
        <PlaceReviewsSection />
      </section>
    </section>
  );
};
