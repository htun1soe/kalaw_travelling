import { Heart } from "lucide-react";
import { useKalaw } from "../../providers/KalawProvider.jsx";
export const FavoriteButton = ({ itemId, label, compact = false }) => {
  const { isFavorite, toggleFavorite, t } = useKalaw();
  const saved = isFavorite(itemId);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(itemId);
      }}
      aria-pressed={saved}
      aria-label={saved ? t.actions.saved : label || t.actions.save}
      className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${compact ? `p-2 bg-catalog-linen/90 hover:bg-catalog-linen text-catalog-pine` : `px-3.5 py-2 border text-xs font-medium rounded-sm ${saved ? "border-catalog-terracotta bg-catalog-terracotta/10 text-catalog-terracotta" : "border-catalog-sand text-catalog-pine hover:border-catalog-pine"}`}`}
    >
      <Heart
        className={`w-3.5 h-3.5 ${saved ? "fill-catalog-terracotta text-catalog-terracotta" : "text-catalog-pine"}`}
      />
      {!compact && <span>{saved ? t.actions.saved : label || t.actions.save}</span>}
    </button>
  );
};
