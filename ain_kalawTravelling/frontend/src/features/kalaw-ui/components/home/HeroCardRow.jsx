import { cn } from "../../utils/cn.js";

const CARD_STEP_PX = 191; // 175px card + 16px gap

/**
 * Horizontal row of portrait destination cards for the hero slider.
 * Translates horizontally so the active card stays visible while clipping at the right edge.
 */
export function HeroCardRow({ slides, activeIndex, onSelect }) {
  const maxOffsetIndex = Math.max(0, slides.length - 3);
  const offsetIndex = Math.min(activeIndex, maxOffsetIndex);
  const translateX = -(offsetIndex * CARD_STEP_PX);

  return (
    <div
      className="kalaw-hero__cards-wrap"
      role="group"
      aria-label="Featured Kalaw destinations"
    >
      <div
        className="kalaw-hero__cards-track"
        style={{ transform: `translateX(${translateX}px)` }}
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id ?? slide.title}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`${slide.region} — ${slide.title}`}
              aria-pressed={isActive}
              className={cn(
                "kalaw-hero__card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                isActive && "kalaw-hero__card--active",
              )}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
                className="kalaw-hero__card-img"
              />
              <div aria-hidden="true" className="kalaw-hero__card-shade" />
              <div className="kalaw-hero__card-meta">
                <div aria-hidden="true" className="kalaw-hero__card-dash" />
                <span className="kalaw-hero__card-region">{slide.region}</span>
                <span className="kalaw-hero__card-title font-serif">
                  {slide.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
