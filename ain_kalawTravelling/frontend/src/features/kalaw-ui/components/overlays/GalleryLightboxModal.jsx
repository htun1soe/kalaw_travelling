import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Film, Info, Mountain, X } from "lucide-react";
import { useKalaw } from "../../providers/KalawProvider.jsx";
export const GalleryLightboxModal = () => {
  const { galleryState, closeGallery, openItemModal, t } = useKalaw();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const thumbnailStripRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedMap, setFailedMap] = useState({});
  useEffect(() => {
    if (galleryState) {
      setActiveIndex(galleryState.initialIndex || 0);
      setFailedMap({});
    }
  }, [galleryState]);
  useEffect(() => {
    thumbnailStripRef.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [galleryState, activeIndex]);
  useEffect(() => {
    if (!galleryState?.media.length) return;
    const total = galleryState.media.length;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeGallery();
      } else if (event.key === "Tab") {
        const controls = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], video[controls], [tabindex="0"]',
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      } else if (event.target.tagName !== "VIDEO") {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setActiveIndex((prev) => (prev + 1) % total);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          setActiveIndex((prev) => (prev - 1 + total) % total);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [galleryState, closeGallery]);
  if (!galleryState?.media.length) return null;
  const items = galleryState.media;
  const safeIdx = activeIndex >= items.length ? 0 : activeIndex;
  const current = items[safeIdx];
  const isFailed = failedMap[safeIdx];
  return (
    <div
      className="fixed inset-0 z-[70] bg-catalog-shadow/95 backdrop-blur-sm text-catalog-alabaster flex flex-col justify-between p-4 md:p-8"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={galleryState.title}
      onClick={closeGallery}
    >
      {/* Top Bar */}
      <div
        className="max-w-[1360px] w-full mx-auto flex items-start sm:items-center justify-between gap-4 pb-4 border-b border-catalog-brass-light/25"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 space-y-0.5">
          {galleryState.subtitle && (
            <p className="text-xs uppercase tracking-[0.18em] text-catalog-brass-light">
              {galleryState.subtitle}
            </p>
          )}
          <h2 className="font-serif text-xl md:text-2xl text-catalog-alabaster leading-relaxed">
            {galleryState.title}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span aria-live="polite" aria-atomic="true" className="text-sm text-catalog-sand tabular-nums">
            {safeIdx + 1} / {items.length}
          </span>
          {galleryState.item && (
            <button
              type="button"
              onClick={() => openItemModal(galleryState.item)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-catalog-brass-light/45 text-xs font-medium text-catalog-alabaster hover:bg-catalog-alabaster/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Info className="w-3.5 h-3.5 text-catalog-brass-light" />
              <span>{t.actions.inspectDossier}</span>
            </button>
          )}
          <button
            type="button"
            ref={closeButtonRef}
            onClick={closeGallery}
            aria-label={t.actions.closeModal}
            className="p-2.5 border border-catalog-alabaster/25 text-catalog-alabaster hover:bg-catalog-alabaster hover:text-catalog-forest transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div
        className="flex-1 max-w-[1200px] w-full mx-auto flex items-center justify-center relative py-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
            aria-label={t.actions.previousPhoto}
            className="absolute left-0 md:left-2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-catalog-charcoal/85 hover:bg-catalog-alabaster text-catalog-alabaster hover:text-catalog-forest border border-catalog-brass-light/35 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="w-full h-full max-h-[68vh] flex flex-col items-center justify-center px-12 md:px-16">
          {current.type === "video" && !isFailed ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              muted
              loop
              playsInline
              onError={() =>
                setFailedMap((prev) => ({
                  ...prev,
                  [safeIdx]: true,
                }))
              }
              className="max-h-[62vh] max-w-full w-auto object-contain border border-catalog-brass-light/25 bg-black"
            />
          ) : isFailed || !current.src ? (
            <div className="w-full max-w-2xl aspect-[16/10] bg-catalog-forest/50 border border-catalog-brass-light/25 flex flex-col items-center justify-center p-8 text-center">
              <Mountain className="w-9 h-9 text-catalog-brass-light mb-3" />
              <p className="font-serif text-xl text-catalog-alabaster">{galleryState.title}</p>
            </div>
          ) : (
            <img
              key={current.src}
              src={current.src}
              alt={current.alt || current.caption || galleryState.title}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedMap((prev) => ({
                  ...prev,
                  [safeIdx]: true,
                }))
              }
              className="max-h-[62vh] max-w-full w-auto object-contain border border-catalog-brass-light/25"
            />
          )}

          {current.caption && (
            <p className="mt-3 text-xs md:text-sm text-catalog-sand text-center max-w-2xl">
              {current.caption}
            </p>
          )}
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
            aria-label={t.actions.nextPhoto}
            className="absolute right-0 md:right-2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-catalog-charcoal/85 hover:bg-catalog-alabaster text-catalog-alabaster hover:text-catalog-forest border border-catalog-brass-light/35 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip */}
      <div
        ref={thumbnailStripRef}
        role="group"
        aria-label="Gallery thumbnails"
        className="max-w-[900px] w-full mx-auto pt-3 border-t border-catalog-brass-light/20 flex items-center justify-start gap-2.5 overflow-x-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {items.map((item, idx) => {
          const thumbSrc = item.type === "video" ? item.poster || item.src : item.src;
          const isActive = idx === safeIdx;
          return (
            <button
              key={idx}
              type="button"
              aria-label={`View photo ${idx + 1}: ${item.caption || galleryState.title}`}
              aria-pressed={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`relative w-20 h-14 shrink-0 overflow-hidden border transition-all cursor-pointer ${isActive ? "border-catalog-brass-light opacity-100 scale-105" : "border-catalog-alabaster/25 opacity-55 hover:opacity-90"}`}
            >
              <img
                src={thumbSrc}
                alt={item.caption || `${galleryState.title} ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {item.type === "video" && (
                <span className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Film className="w-4 h-4 text-catalog-alabaster" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
