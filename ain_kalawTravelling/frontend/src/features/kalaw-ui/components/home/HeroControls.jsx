import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Bottom controls for the hero slider: 48px prev/next buttons,
 * thin white progress line, and large serif slide number.
 */
export function HeroControls({
  activeIndex,
  total,
  progress,
  onPrev,
  onNext,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
}) {
  const formattedNumber = String(activeIndex + 1).padStart(2, "0");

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

      <div aria-hidden="true" className="kalaw-hero__progress-track">
        <div
          className="kalaw-hero__progress-fill"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      <p
        aria-label={`Slide ${activeIndex + 1} of ${total}`}
        className="kalaw-hero__counter font-serif"
      >
        {formattedNumber}
      </p>
    </div>
  );
}
