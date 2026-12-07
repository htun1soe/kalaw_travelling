import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Bottom controls for the hero slider: prev/next buttons (hidden on small touch screens),
 * railway-inspired progress track, lightweight serif counter with total, and scroll cue.
 */
export function HeroControls({
  activeIndex,
  total,
  progress,
  onPrev,
  onNext,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  scrollLabel = "Scroll",
}) {
  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div className="kalaw-hero__controls">
      <div className="kalaw-hero__nav-btns">
        <button
          type="button"
          onClick={onPrev}
          aria-label={prevLabel}
          className="kalaw-hero__nav-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={nextLabel}
          className="kalaw-hero__nav-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      {/* Railway-inspired track divider + progress fill */}
      <div aria-hidden="true" className="kalaw-hero__progress-track">
        <div
          className="kalaw-hero__progress-fill"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      <div className="kalaw-hero__controls-right">
        <p
          aria-label={`Slide ${activeIndex + 1} of ${total}`}
          className="kalaw-hero__counter-wrap"
        >
          <span className="kalaw-hero__counter font-serif">
            {formattedCurrent}
          </span>
          <span className="kalaw-hero__counter-total">/{formattedTotal}</span>
        </p>

        <a
          href="#explore"
          aria-label="Scroll to Explore Kalaw"
          className="kalaw-hero__scroll-cue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>{scrollLabel}</span>
          <ChevronDown aria-hidden="true" className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
