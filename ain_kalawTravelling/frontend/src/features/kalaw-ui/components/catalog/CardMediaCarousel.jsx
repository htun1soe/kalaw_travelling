import { useState } from "react";
import { ChevronLeft, ChevronRight, Film, Images, Mountain, Play } from "lucide-react";
import { useKalaw } from "../../providers/KalawProvider.jsx";
import { buildFallbackMedia } from "../../data/catalog.js";
export function resolveMediaList(media, fallbackImages, title) {
  if (media && media.length >= 3) return media;
  const baseImages = fallbackImages.filter(Boolean);
  if (baseImages.length >= 3) {
    return baseImages.map((src, i) => ({
      type: "image",
      src,
      caption: `${title} — View ${i + 1}`,
    }));
  }
  return buildFallbackMedia(baseImages[0] || "", title);
}
export const CardMediaCarousel = ({
  title,
  subtitle,
  media,
  aspectClass = "aspect-[4/3]",
  className = "",
  onOpenInfo,
  modalItem,
  topRightOverlay,
  compactControls = false,
}) => {
  const { openGallery, t } = useKalaw();
  const [index, setIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState({});
  const items = media.length > 0 ? media : buildFallbackMedia("", title);
  const safeIndex = index >= items.length ? 0 : index;
  const active = items[safeIndex];
  const handlePrev = (e) => {
    e.stopPropagation();
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };
  const handleNext = (e) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % items.length);
  };
  const handleOpenGallery = (e) => {
    e.stopPropagation();
    openGallery(title, items, safeIndex, subtitle, modalItem);
  };
  const isFailed = failedSlides[safeIndex];
  return (
    <div
      className={`group/media relative overflow-hidden bg-catalog-graphite/10 select-none ${aspectClass} ${className}`}
    >
      {/* Active Photo or Video */}
      {active.type === "video" && !isFailed ? (
        <div
          onClick={onOpenInfo}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenInfo();
            }
          }}
          aria-label={`${title} — ${t.actions.videoClip}`}
          className="w-full h-full relative cursor-pointer bg-catalog-bark"
        >
          <video
            key={active.src}
            src={active.src}
            poster={active.poster}
            autoPlay
            muted
            loop
            playsInline
            onError={() =>
              setFailedSlides((prev) => ({
                ...prev,
                [safeIndex]: true,
              }))
            }
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-catalog-graphite/75 text-catalog-linen text-[11px] font-medium backdrop-blur-xs">
            <Play className="w-3 h-3 fill-current" />
            <span>{t.actions.videoClip}</span>
          </div>
        </div>
      ) : isFailed || !active.src ? (
        <button
          type="button"
          onClick={onOpenInfo}
          className="w-full h-full bg-catalog-sand/50 border border-catalog-pine/15 flex flex-col items-center justify-center p-6 text-center cursor-pointer"
        >
          <Mountain className="w-7 h-7 text-catalog-pine/60 mb-2" strokeWidth={1.5} />
          <p className="font-serif text-base text-catalog-pine">{title}</p>
          <span className="text-xs text-catalog-moss mt-1">Kalaw Highland Archive</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onOpenInfo}
          aria-label={title}
          className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-catalog-pine"
        >
          <img
            key={active.src}
            src={active.src}
            alt={active.caption || title}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedSlides((prev) => ({
                ...prev,
                [safeIndex]: true,
              }))
            }
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>
      )}

      {/* Subtle Bottom Contrast Scrim for Carousel Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-catalog-ash/75 via-catalog-ash/25 to-transparent" />

      {/* Top Right Overlay (e.g. Favorite button) */}
      {topRightOverlay && (
        <div className="absolute top-3 right-3 z-20" onClick={(e) => e.stopPropagation()}>
          {topRightOverlay}
        </div>
      )}

      {/* Left / Right Toggle Buttons */}
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={t.actions.previousPhoto}
            className={`absolute left-2.5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center bg-catalog-linen/90 text-catalog-pine hover:bg-catalog-linen border border-catalog-pine/15 transition-all cursor-pointer shadow-xs ${compactControls ? "w-7 h-7" : "w-9 h-9"}`}
          >
            <ChevronLeft className={compactControls ? "w-3.5 h-3.5" : "w-4 h-4"} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={t.actions.nextPhoto}
            className={`absolute right-2.5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center bg-catalog-linen/90 text-catalog-pine hover:bg-catalog-linen border border-catalog-pine/15 transition-all cursor-pointer shadow-xs ${compactControls ? "w-7 h-7" : "w-9 h-9"}`}
          >
            <ChevronRight className={compactControls ? "w-3.5 h-3.5" : "w-4 h-4"} />
          </button>
        </>
      )}

      {/* Bottom Controls Row: Indicators + Counter & View in Gallery Button */}
      <div className="absolute inset-x-3 bottom-2.5 z-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {!compactControls && (
            <div className="flex items-center gap-1 mr-1">
              {items.map((m, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex(idx);
                  }}
                  aria-label={`Slide ${idx + 1}${m.type === "video" ? " (Video)" : ""}`}
                  className={`h-1.5 transition-all cursor-pointer ${idx === safeIndex ? "w-5 bg-catalog-linen" : "w-2 bg-catalog-linen/45 hover:bg-catalog-linen/80"}`}
                />
              ))}
            </div>
          )}
          <span className="inline-flex items-center gap-1 rounded-sm bg-card/95 px-1.5 py-0.5 text-[11px] font-medium text-primary-hover tabular-nums">
            {items.some((m) => m.type === "video") && !compactControls && (
              <Film className="w-3 h-3 text-primary-hover" />
            )}
            <span>
              {safeIndex + 1}/{items.length}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleOpenGallery}
          className={`inline-flex items-center gap-1.5 bg-catalog-graphite/85 hover:bg-catalog-pine text-catalog-linen border border-catalog-linen/25 backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${compactControls ? "px-2 py-1 text-[10px]" : "px-2.5 py-1.5 text-[11px] font-medium"}`}
        >
          <Images className="w-3 h-3 shrink-0" />
          <span>{t.actions.viewInGallery}</span>
        </button>
      </div>
    </div>
  );
};
