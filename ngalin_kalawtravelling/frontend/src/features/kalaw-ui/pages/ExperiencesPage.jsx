import { useMemo, useState } from "react";
import { CardMediaCarousel, resolveMediaList } from "../components/catalog/CardMediaCarousel.jsx";
import { FavoriteButton } from "../components/catalog/FavoriteButton.jsx";
import { useKalaw } from "../providers/KalawProvider.jsx";
const CATEGORIES = [
  "All",
  "Guided Trekking",
  "Cultural Immersion",
  "Photography Tours",
  "Nature Exploration",
  "Culinary Workshops",
];
export const ExperiencesPage = () => {
  const { experiences, addToTripPlan, openItemModal, t } = useKalaw();
  const [selectedCat, setSelectedCat] = useState("All");
  const [plannedId, setPlannedId] = useState(null);
  const filtered = useMemo(
    () =>
      selectedCat === "All" ? experiences : experiences.filter((e) => e.category === selectedCat),
    [experiences, selectedCat],
  );
  return (
    <div className="catalog-content pt-24 pb-24 max-w-[1360px] mx-auto px-6 md:px-10">
      <div className="max-w-3xl space-y-4 pb-10 border-b border-catalog-sand">
        <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
          {t.pages.expEyebrow}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-catalog-pine headline-balance">
          {t.pages.expTitle}
        </h1>
        <p className="text-base text-catalog-graphite/80 leading-relaxed">{t.pages.expDesc}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 py-6 border-b border-catalog-sand">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${selectedCat === cat ? "bg-catalog-pine text-catalog-linen" : "text-catalog-graphite/80 hover:bg-catalog-sand/50"}`}
          >
            {t.categories[cat] || cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
        {filtered.map((exp) => (
          <article
            key={exp.id}
            className="group border border-catalog-sand bg-catalog-linen flex flex-col"
          >
            <CardMediaCarousel
              title={exp.title}
              subtitle={`${t.categories[exp.category] || exp.category} · ${exp.location}`}
              media={resolveMediaList(exp.media, [exp.image], exp.title)}
              aspectClass="aspect-[16/10]"
              onOpenInfo={() =>
                openItemModal({
                  kind: "experience",
                  data: exp,
                })
              }
              modalItem={{
                kind: "experience",
                data: exp,
              }}
              topRightOverlay={<FavoriteButton itemId={exp.id} compact />}
            />
            <div className="p-6 md:p-8 flex-1 flex flex-col space-y-4">
              <div className="flex items-center justify-between text-xs text-catalog-olive">
                <span>
                  {t.categories[exp.category] || exp.category} · {exp.duration}
                </span>
                <span>{t.categories[exp.difficulty] || exp.difficulty}</span>
              </div>
              <h2 className="font-serif text-3xl text-catalog-forest">
                <button
                  type="button"
                  onClick={() =>
                    openItemModal({
                      kind: "experience",
                      data: exp,
                    })
                  }
                  className="text-left hover:text-catalog-brass transition-colors cursor-pointer"
                >
                  {exp.title}
                </button>
              </h2>
              <p className="text-sm text-catalog-charcoal/85 leading-relaxed">
                {exp.shortDescription}
              </p>
              <div className="text-xs text-catalog-olive space-y-1">
                <p>
                  {t.modal.guide}:{" "}
                  <span className="text-catalog-charcoal font-medium">{exp.guideName}</span>
                </p>
                <p>{exp.included.join(" · ")}</p>
              </div>
              <div className="pt-4 mt-auto border-t border-catalog-sand flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-serif text-2xl text-catalog-pine tabular-nums">
                    ${exp.pricePerGuest}
                  </span>
                  <span className="text-xs text-catalog-moss">
                    {" "}
                    {t.home.perGuest} (max {exp.maxGroupSize})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToTripPlan({
                        day: 2,
                        type: "experience",
                        itemId: exp.id,
                        title: exp.title,
                        location: exp.location,
                        timeSlot: exp.duration,
                      });
                      setPlannedId(exp.id);
                    }}
                    className="px-3.5 py-2 border border-catalog-pine/30 text-xs font-medium text-catalog-pine rounded-sm hover:border-catalog-pine cursor-pointer whitespace-nowrap"
                  >
                    {plannedId === exp.id ? t.actions.addedToPlan : `+ ${t.actions.addToTripPlan}`}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openItemModal({
                        kind: "experience",
                        data: exp,
                      })
                    }
                    className="px-4 py-2 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t.actions.requestDate}
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
