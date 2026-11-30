import { heroPhotos } from "../../data/heroPhotos.js";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { cn } from "../../utils/cn.js";
const arrowButton =
  "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center border border-primary/15 bg-catalog-linen/90 text-primary shadow-sm transition-colors hover:bg-catalog-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft";
export function HeroGallery({
  photos = heroPhotos,
  label = "Kalaw photo gallery",
  className,
} = {}) {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const index = Math.min(active, photos.length - 1);
  const photo = photos[index];
  const photoId = useId();
  const instructionsId = useId();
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
        "relative flex w-full min-w-0 max-w-[34rem] flex-col gap-3 justify-self-center text-deep-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft md:justify-self-end",
        className,
      )}
    >
      <p id={instructionsId} className="sr-only">
        Use the left and right arrow keys, swipe the photo, or select a thumbnail to browse.
      </p>
      <div className="overflow-hidden border border-gold-soft/40 bg-catalog-cypress/90 shadow-luxe">
        <div id={photoId} className="relative aspect-[16/10] overflow-hidden bg-deep">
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
              }}
              className="absolute inset-0 size-full cursor-grab object-cover active:cursor-grabbing"
            />
          </AnimatePresence>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous gallery photo"
                onClick={() => changePhoto(-1)}
                className={cn(arrowButton, "left-2.5")}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next gallery photo"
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
          <span aria-hidden="true" className="shrink-0 text-xs text-gold-soft tabular-nums">
            {index + 1} / {photos.length}
          </span>
        </div>
      </div>

      {photos.length > 1 && (
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: `repeat(${Math.min(photos.length, 5)}, minmax(0, 1fr))` }}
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
                "relative aspect-[4/3] min-h-11 max-h-20 overflow-hidden border bg-deep transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft",
                index === photoIndex
                  ? "border-deep-foreground"
                  : "border-deep-foreground/25 opacity-70 hover:opacity-100",
              )}
            >
              <img
                src={item.src}
                alt=""
                width={120}
                height={90}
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
