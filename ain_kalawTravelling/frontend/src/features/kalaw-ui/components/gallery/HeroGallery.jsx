import { heroPhotos } from "../../data/heroPhotos.js";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../../utils/cn.js";
const arrowButton =
  "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-primary/15 bg-card/95 text-primary-hover shadow-sm transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export function HeroGallery({
  photos = heroPhotos,
  label = "Kalaw photo gallery",
  onOpenPhoto,
  aspectClassName = "aspect-[16/10]",
  thumbnailLayout = "grid",
  className,
} = {}) {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const index = Math.min(active, photos.length - 1);
  const photo = photos[index];
  const photoId = useId();
  const instructionsId = useId();
  const thumbnailsRef = useRef(null);
  useEffect(() => {
    const strip = thumbnailsRef.current;
    const selected = strip?.querySelector('[aria-pressed="true"]');
    if (thumbnailLayout === "strip" && selected) {
      strip.scrollTo({
        left: Math.max(0, selected.offsetLeft - (strip.clientWidth - selected.clientWidth) / 2),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, [index, thumbnailLayout, reducedMotion]);
  if (!photo) return null;
  function changePhoto(direction) {
    setActive(
      (current) =>
        (Math.min(current, photos.length - 1) + direction + photos.length) % photos.length,
    );
  }
  return (
    <div
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
      aria-describedby={instructionsId}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          changePhoto(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className={cn(
        "relative flex w-full min-w-0 max-w-[34rem] flex-col gap-3 justify-self-center text-deep-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:justify-self-end",
        className,
      )}
    >
      <p id={instructionsId} className="sr-only">
        Use the left and right arrow keys, swipe the photo, or select a thumbnail to browse.
      </p>
      <div className="overflow-hidden rounded-2xl border border-card/80 bg-card text-foreground shadow-luxe">
        <div id={photoId} className={cn("relative overflow-hidden bg-deep", aspectClassName)}>
          <AnimatePresence initial={false}>
            <motion.img
              key={`${photo.src}-${index}`}
              src={photo.src}
              alt={photo.alt}
              width={1200}
              height={900}
              draggable={false}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.25,
              }}
              drag="x"
              dragConstraints={{
                left: 0,
                right: 0,
              }}
              dragElastic={0.12}
              onDragEnd={(_event, info) => {
                if (Math.abs(info.offset.x) > 40) changePhoto(info.offset.x < 0 ? 1 : -1);
              }}
              style={{
                touchAction: "pan-y",
                objectPosition: photo.position ?? "center",
              }}
              className="absolute inset-0 size-full cursor-grab object-cover active:cursor-grabbing"
            />
          </AnimatePresence>
          {onOpenPhoto && (
            <button
              type="button"
              aria-label="Expand current gallery photo"
              aria-haspopup="dialog"
              onClick={() => onOpenPhoto(index)}
              className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-white/35 bg-catalog-forest/60 text-white backdrop-blur-sm transition-colors hover:bg-catalog-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Maximize2 aria-hidden="true" className="size-5" />
            </button>
          )}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous gallery photo"
                aria-controls={photoId}
                onClick={() => changePhoto(-1)}
                className={cn(arrowButton, "left-2.5")}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next gallery photo"
                aria-controls={photoId}
                onClick={() => changePhoto(1)}
                className={cn(arrowButton, "right-2.5")}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex min-h-18 items-center justify-between gap-3 p-4">
          <p aria-live="polite" aria-atomic="true" className="font-display text-xl sm:text-2xl">
            {photo.title}
            <span className="sr-only">
              , photo {index + 1} of {photos.length}
            </span>
          </p>
          <span aria-hidden="true" className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {index + 1} / {photos.length}
          </span>
        </div>
      </div>

      {photos.length > 1 && (
        <div
          ref={thumbnailsRef}
          className={cn(
            "relative gap-2",
            thumbnailLayout === "strip" ? "flex overflow-x-auto py-1" : "grid",
          )}
          style={
            thumbnailLayout === "strip"
              ? undefined
              : { gridTemplateColumns: `repeat(${Math.min(photos.length, 5)}, minmax(0, 1fr))` }
          }
          role="group"
          aria-label="Choose a gallery photo"
        >
          {photos.map((item, photoIndex) => (
            <button
              key={`${item.src}-${photoIndex}`}
              type="button"
              aria-label={`Show ${item.title.toLowerCase()}`}
              aria-pressed={index === photoIndex}
              aria-controls={photoId}
              onClick={() => setActive(photoIndex)}
              className={cn(
                "relative aspect-[4/3] min-h-11 max-h-20 overflow-hidden rounded-lg border bg-deep transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                index === photoIndex
                  ? "border-primary ring-1 ring-primary/40"
                  : "border-deep-foreground/30 opacity-75 hover:opacity-100",
                thumbnailLayout === "strip" && "w-24 shrink-0 sm:w-28",
              )}
            >
              <img
                src={item.src}
                alt=""
                width={120}
                height={90}
                loading="lazy"
                draggable={false}
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
