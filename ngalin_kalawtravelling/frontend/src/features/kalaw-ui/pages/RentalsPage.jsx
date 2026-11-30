import { useMemo, useState } from "react";
import { CardMediaCarousel, resolveMediaList } from "../components/catalog/CardMediaCarousel.jsx";
import { useKalaw } from "../providers/KalawProvider.jsx";
const CATEGORIES = [
  "All",
  "Motorbike Rentals",
  "Car Rentals",
  "Private Drivers",
  "Local Transfers",
];
export const RentalsPage = () => {
  const { rentals, openItemModal, t } = useKalaw();
  const [cat, setCat] = useState("All");
  const filtered = useMemo(
    () => (cat === "All" ? rentals : rentals.filter((r) => r.category === cat)),
    [rentals, cat],
  );
  return (
    <div className="catalog-content pt-24 pb-24 max-w-[1360px] mx-auto px-6 md:px-10">
      <div className="max-w-3xl space-y-4 pb-10 border-b border-catalog-sand">
        <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
          {t.pages.rentalsEyebrow}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-catalog-pine headline-balance">
          {t.pages.rentalsTitle}
        </h1>
        <p className="text-base text-catalog-graphite/80 leading-relaxed">{t.pages.rentalsDesc}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 py-6 border-b border-catalog-sand">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${cat === c ? "bg-catalog-pine text-catalog-linen" : "text-catalog-graphite/80 hover:bg-catalog-sand/50"}`}
          >
            {t.categories[c] || c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
        {filtered.map((rental) => (
          <article
            key={rental.id}
            className="group border border-catalog-sand bg-catalog-linen flex flex-col"
          >
            <CardMediaCarousel
              title={rental.name}
              subtitle={`${t.categories[rental.category] || rental.category} · ${rental.location}`}
              media={resolveMediaList(rental.media, [rental.image], rental.name)}
              aspectClass="aspect-[16/10]"
              onOpenInfo={() =>
                openItemModal({
                  kind: "rental",
                  data: rental,
                })
              }
              modalItem={{
                kind: "rental",
                data: rental,
              }}
            />
            <div className="p-6 md:p-8 flex-1 flex flex-col space-y-4">
              <div className="flex items-center justify-between text-xs text-catalog-moss">
                <span>
                  {t.categories[rental.category] || rental.category} · {rental.location}
                </span>
                <span>{rental.includesDriver ? "Driver Included" : "Self-Drive"}</span>
              </div>
              <h2 className="font-serif text-3xl text-catalog-pine">
                <button
                  type="button"
                  onClick={() =>
                    openItemModal({
                      kind: "rental",
                      data: rental,
                    })
                  }
                  className="text-left hover:text-catalog-terracotta transition-colors cursor-pointer"
                >
                  {rental.name}
                </button>
              </h2>
              <p className="text-sm text-catalog-graphite/85 leading-relaxed">
                {rental.shortDescription}
              </p>
              <p className="text-xs text-catalog-moss">
                {rental.transmissionOrService} · {rental.capacity}
              </p>
              <ul className="space-y-1 text-xs text-catalog-graphite/80 border-t border-catalog-sand pt-3">
                {rental.terms.map((term) => (
                  <li key={term}>— {term}</li>
                ))}
              </ul>
              <div className="pt-4 mt-auto border-t border-catalog-sand flex items-center justify-between gap-3">
                <div>
                  <span className="font-serif text-2xl text-catalog-pine tabular-nums">
                    ${rental.pricePerDay}
                  </span>
                  <span className="text-xs text-catalog-moss"> {t.home.perDay}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openItemModal({
                      kind: "rental",
                      data: rental,
                    })
                  }
                  className="px-4 py-2.5 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.actions.requestVehicle}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
