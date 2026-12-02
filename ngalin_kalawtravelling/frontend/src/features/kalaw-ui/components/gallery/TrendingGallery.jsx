import { useState, useRef, useEffect, useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Image as ImagePlaceholderIcon,
} from "lucide-react";
import { trendingDestinations } from "../../data/trendingDestinations.js";

const fallbackImage = new URL("../../assets/images/trending/fallback.svg", import.meta.url).href;

const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 100,
  damping: 16,
  mass: 0.75,
  restDelta: 0.005,
  duration: 0.3,
};

const blurChildVariants = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: SPRING_TRANSITION,
  },
};

export function TrendingGallery({ items = trendingDestinations } = {}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(() => items[0]?.id ?? null);
  const [settledId, setSettledId] = useState(() => items[0]?.id ?? null);
  const [imageErrorMap, setImageErrorMap] = useState({});

  const trackId = useId();
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const scrollTimerRef = useRef(null);

  const foundIndex = items.findIndex((item) => item.id === activeId);
  const activeIndex = foundIndex >= 0 ? foundIndex : 0;

  const settledFoundIndex = items.findIndex((item) => item.id === settledId);
  const settledIndex = settledFoundIndex >= 0 ? settledFoundIndex : 0;

  const getSlideScrollLeft = (track, index) => {
    const slideEl = slideRefs.current[index];
    if (!slideEl || !track) return 0;
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    return Math.max(0, slideEl.offsetLeft - padLeft);
  };

  // Keep scroll position aligned when the items prop changes
  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const nextActiveIndex = items.findIndex((item) => item.id === activeId);
    const resolvedIndex = nextActiveIndex >= 0 ? nextActiveIndex : 0;
    const targetLeft = getSlideScrollLeft(track, resolvedIndex);

    if (Math.abs(track.scrollLeft - targetLeft) > 4) {
      track.scrollTo({ left: targetLeft, behavior: "auto" });
    }
    // Only re-sync when the items list itself changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  const hasMultipleItems = items.length > 1;
  const settledDestination = items[settledIndex] || items[0];

  const scrollToSlideIndex = (targetIndex) => {
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const targetItem = items[targetIndex];
    setActiveId(targetItem.id);

    const track = trackRef.current;
    if (track) {
      track.scrollTo({
        left: getSlideScrollLeft(track, targetIndex),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }

    if (prefersReducedMotion) {
      setSettledId(targetItem.id);
    }
  };

  const goToPrevious = () => {
    if (!hasMultipleItems) return;
    scrollToSlideIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    if (!hasMultipleItems) return;
    scrollToSlideIndex((activeIndex + 1) % items.length);
  };

  const goToSlide = (index) => {
    scrollToSlideIndex(index);
  };

  const handleScroll = () => {
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = setTimeout(() => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;
      let nearestIndex = 0;
      let minDistance = Infinity;
      for (let i = 0; i < items.length; i += 1) {
        const dist = Math.abs(track.scrollLeft - getSlideScrollLeft(track, i));
        if (dist < minDistance) {
          minDistance = dist;
          nearestIndex = i;
        }
      }
      const nextItem = items[nearestIndex];
      if (nextItem) {
        setActiveId(nextItem.id);
        setSettledId(nextItem.id);
      }
    }, 120);
  };

  const handleKeyDown = (e) => {
    if (!hasMultipleItems) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrevious();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  };

  const handleImageError = (id) => {
    setImageErrorMap((prev) =>
      prev[id] ? prev : { ...prev, [id]: "fallback" }
    );
  };

  const handleFallbackError = (id) => {
    setImageErrorMap((prev) =>
      prev[id] === "failed" ? prev : { ...prev, [id]: "failed" }
    );
  };

  const headerContainerVariants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion
        ? {}
        : {
            staggerChildren: 0.2,
            delayChildren: 0.2,
          },
    },
  };

  return (
    <section
      id="trending-gallery"
      className="trending-gallery mt-16 w-full overflow-x-clip rounded-2xl bg-secondary text-foreground sm:mt-20"
      aria-labelledby="trending-gallery-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-12">
        <motion.header
          className="max-w-2xl"
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={headerContainerVariants}
        >
          <motion.h3
            id="trending-gallery-heading"
            className="text-4xl md:text-[2.4rem] font-semibold tracking-tight text-foreground"
            variants={prefersReducedMotion ? undefined : blurChildVariants}
          >
            Trending
          </motion.h3>
          <motion.p
            className="my-4 md:my-6 text-base md:text-lg text-muted-foreground"
            variants={prefersReducedMotion ? undefined : blurChildVariants}
          >
            Explore featured destinations across Myanmar, from mountain trails to
            lakeside villages.
          </motion.p>
        </motion.header>

        <motion.div
          className="mt-4"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.3 }}
          onKeyDown={handleKeyDown}
        >
          <div
            id={trackId}
            ref={trackRef}
            className={`trending-track ${
              prefersReducedMotion ? "trending-track-reduced" : ""
            }`}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Trending destinations"
            onScroll={handleScroll}
          >
            {items.map((item, index) => {
              const errorState = imageErrorMap[item.id];
              const imageCellContent =
                errorState === "failed" ? (
                  <div
                    className="size-full flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground p-6"
                    role="img"
                    aria-label={item.imageAlt || `${item.title} placeholder`}
                  >
                    <ImagePlaceholderIcon aria-hidden="true" className="size-12 text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">
                      {item.title}
                    </span>
                  </div>
                ) : errorState === "fallback" ? (
                  <img
                    src={fallbackImage}
                    alt={item.imageAlt || item.title}
                    className="size-full object-cover object-center"
                    onError={() => handleFallbackError(item.id)}
                  />
                ) : (
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="size-full object-cover object-center"
                    onError={() => handleImageError(item.id)}
                  />
                );

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  className="trending-slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${items.length}`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] items-center gap-8 md:gap-10">
                    <div className="min-w-0">
                      {index === 0 ? (
                        <motion.div
                          className="relative overflow-hidden rounded-xl shadow-soft aspect-video bg-muted"
                          initial={
                            prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                          }
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.3, delay: 0 }
                          }
                        >
                          {imageCellContent}
                        </motion.div>
                      ) : (
                        <div className="relative overflow-hidden rounded-xl shadow-soft aspect-video bg-muted">
                          {imageCellContent}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <span
                        className="block mb-4 text-xs md:text-sm font-medium text-primary-hover"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(items.length).padStart(2, "0")}
                      </span>
                      <h4 className="text-3xl md:text-[2.4rem] font-semibold tracking-tight text-foreground">
                        {item.title}
                      </h4>
                      <p className="my-4 md:my-6 text-base md:text-lg text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMultipleItems && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous destination"
                  aria-controls={trackId}
                  className="trending-nav-btn inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <ChevronLeftIcon aria-hidden="true" className="size-5" />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next destination"
                  aria-controls={trackId}
                  className="trending-nav-btn inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <ChevronRightIcon aria-hidden="true" className="size-5" />
                </button>
              </div>

              <div
                className="flex items-center gap-1"
                aria-label="Choose destination"
              >
                {items.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="trending-indicator-btn group min-h-11 min-w-11 inline-flex items-center justify-center cursor-pointer"
                      onClick={() => goToSlide(index)}
                      aria-label={`Go to slide ${index + 1} of ${items.length}`}
                      aria-controls={trackId}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span
                        className={`block h-2.5 rounded-full transition-all duration-200 ${
                          isActive
                            ? "w-7 bg-primary"
                            : "w-2.5 border border-input bg-card group-hover:border-primary-hover"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="sr-only" aria-live="polite">
            Slide {settledIndex + 1} of {items.length}:{" "}
            {settledDestination.title}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
