/**
 * Horizontal row of upcoming destination preview cards for the hero slider.
 * Excludes the currently active slide to avoid duplicating the background image.
 */
export function HeroCardRow({ slides, activeIndex, onSelect }) {
  const total = slides.length;
  if (total <= 1) return null;

  const upcomingSlides = [];
  for (let offset = 1; offset < total; offset += 1) {
    const slideIndex = (activeIndex + offset) % total;
    upcomingSlides.push({ slide: slides[slideIndex], slideIndex });
  }

  return (
    <div
      className="kalaw-hero__cards-wrap"
      role="group"
      aria-label="Upcoming Kalaw destinations"
    >
      <div className="kalaw-hero__cards-track">
        {upcomingSlides.map(({ slide, slideIndex }, order) => (
          <button
            key={slide.id ?? slide.title}
            type="button"
            onClick={() => onSelect(slideIndex)}
            aria-label={`${slide.region} — ${slide.title}`}
            className="kalaw-hero__card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={order === 0 ? "eager" : "lazy"}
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
        ))}
      </div>
    </div>
  );
}
