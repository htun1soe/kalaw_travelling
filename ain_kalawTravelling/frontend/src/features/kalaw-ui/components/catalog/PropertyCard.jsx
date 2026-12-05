import { ArrowRight, Mail, MapPin, Ruler, User } from "lucide-react";
import { useKalaw } from "../../providers/KalawProvider.jsx";
import { CardMediaCarousel, resolveMediaList } from "./CardMediaCarousel.jsx";
import { FavoriteButton } from "./FavoriteButton.jsx";
export const PropertyCard = ({ prop, variant = "light" }) => {
  const { openItemModal, t } = useKalaw();
  const isDark = variant === "dark";
  const media = resolveMediaList(prop.media, prop.images, prop.title);
  const handleOpenModal = () =>
    openItemModal({
      kind: "property",
      data: prop,
    });
  return (
    <article
      className={`group flex flex-col w-full border transition-colors ${isDark ? "border-catalog-brass-light/25 bg-catalog-forest/55 text-catalog-alabaster" : "border-catalog-brass/35 bg-catalog-alabaster text-catalog-charcoal"}`}
    >
      <CardMediaCarousel
        title={prop.title}
        subtitle={`${t.categories[prop.category] || prop.category} · ${prop.location}`}
        media={media}
        aspectClass={isDark ? "aspect-[4/3]" : "aspect-[16/10]"}
        onOpenInfo={handleOpenModal}
        modalItem={{
          kind: "property",
          data: prop,
        }}
        topRightOverlay={<FavoriteButton itemId={prop.id} compact />}
      />

      <div className="p-6 flex-1 flex flex-col space-y-3.5">
        <div
          className={`flex items-center justify-between gap-2 text-xs ${isDark ? "text-catalog-brass-light" : "text-catalog-brass"}`}
        >
          <span>{t.categories[prop.category] || prop.category}</span>
          <span
            className={`font-medium ${isDark ? "text-catalog-alabaster" : "text-catalog-forest"}`}
          >
            {t.categories[prop.status] || prop.status}
          </span>
        </div>

        <h3
          className={`font-serif text-2xl leading-relaxed ${isDark ? "text-catalog-alabaster" : "text-catalog-forest"}`}
        >
          <button
            type="button"
            onClick={handleOpenModal}
            className={`text-left transition-colors cursor-pointer ${isDark ? "hover:text-catalog-brass-light" : "hover:text-catalog-brass"}`}
          >
            {prop.title}
          </button>
        </h3>

        <p
          className={`text-sm leading-relaxed flex-1 ${isDark ? "text-catalog-alabaster/80" : "text-catalog-charcoal/85"}`}
        >
          {prop.shortDescription}
        </p>

        <dl
          className={`grid grid-cols-1 gap-2 py-3 border-t border-b text-xs ${isDark ? "border-catalog-brass-light/20 text-catalog-sand" : "border-catalog-brass/25 text-catalog-olive"}`}
        >
          <div className="flex items-start justify-between gap-3">
            <dt className="inline-flex items-center gap-1.5 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-catalog-brass" />
              <span>{t.actions.locationLabel}</span>
            </dt>
            <dd
              className={`text-right font-medium ${isDark ? "text-catalog-alabaster" : "text-catalog-forest"}`}
            >
              {prop.location}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0">{t.actions.landTypeLabel}</dt>
            <dd
              className={`text-right font-medium ${isDark ? "text-catalog-alabaster" : "text-catalog-forest"}`}
            >
              {t.categories[prop.category] || prop.category} · {prop.titleStatus}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3 tabular-nums">
            <dt className="inline-flex items-center gap-1.5 shrink-0">
              <Ruler className="w-3.5 h-3.5 text-catalog-brass" />
              <span>{t.actions.areaLabel}</span>
            </dt>
            <dd
              className={`text-right font-medium ${isDark ? "text-catalog-alabaster" : "text-catalog-forest"}`}
            >
              {prop.areaSize}
              {prop.bedrooms ? ` · ${prop.bedrooms} ${t.modal.bedShort}` : ""}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="inline-flex items-center gap-1.5 shrink-0">
              <User className="w-3.5 h-3.5 text-catalog-brass" />
              <span>{t.actions.contactLabel}</span>
            </dt>
            <dd
              className={`text-right font-medium ${isDark ? "text-catalog-alabaster" : "text-catalog-forest"}`}
            >
              <span>{prop.agentName}</span>
              <span className="block text-[11px] opacity-80 inline-flex items-center justify-end gap-1 ml-1">
                <Mail className="w-3 h-3 inline" /> {prop.agentContact}
              </span>
            </dd>
          </div>
        </dl>

        <div className="pt-1 flex items-center justify-between gap-3">
          <div>
            <span
              className={`font-serif text-2xl tabular-nums ${isDark ? "text-catalog-alabaster" : "text-catalog-forest"}`}
            >
              ${prop.price.toLocaleString()}
            </span>
            {prop.priceUnit === "per month" && (
              <span className={`text-xs ${isDark ? "text-catalog-sand" : "text-catalog-olive"}`}>
                {" "}
                {t.home.perMonth}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer whitespace-nowrap rounded-sm transition-colors ${isDark ? "px-3.5 py-2 bg-catalog-brass-light text-catalog-forest hover:bg-catalog-alabaster" : "px-3.5 py-2 bg-catalog-forest text-catalog-alabaster hover:bg-catalog-brass"}`}
          >
            <span>{t.actions.inspectDossier}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
