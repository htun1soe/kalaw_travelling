import { useRef } from "react";
import { ChevronIcon, PinIcon } from "../common/icons.jsx";
import { SectionHeading, container } from "../common/Section.jsx";
import { Button } from "../common/Button.jsx";
import { eventsForMonth } from "../../data/guides-home.js";
import { cn } from "../../utils/cn.js";
/* ---------------- Services + intro ---------------- */
/* ---------------- Services + intro ---------------- */

/* ---------------- This month ---------------- */
export function SeasonalEvents() {
  const now = new Date();
  const monthName = new Intl.DateTimeFormat("en", {
    month: "long",
  }).format(now);
  const events = eventsForMonth(now.getMonth());
  const railRef = useRef(null);
  const scroll = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: dir * rail.clientWidth * 0.8,
      behavior: "smooth",
    });
  };
  return (
    <section
      id="seasonal-events"
      aria-labelledby="seasonal-events-title"
      className="bg-secondary py-24 lg:py-32"
    >
      <div className={container}>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Current month highlights"
            title={
              <span id="seasonal-events-title">
                Kalaw in <em className="text-primary-glow">{monthName}</em>
              </span>
            }
            description="See what’s happening and find a few timely places to explore this month."
          />
          <div className="flex gap-3 lg:hidden">
            <Button
              variant="outlineGold"
              size="round"
              aria-label="Scroll events left"
              onClick={() => scroll(-1)}
            >
              <ChevronIcon direction="left" />
            </Button>
            <Button
              variant="outlineGold"
              size="round"
              aria-label="Scroll events right"
              onClick={() => scroll(1)}
            >
              <ChevronIcon direction="right" />
            </Button>
          </div>
        </div>

        <div
          ref={railRef}
          role="region"
          tabIndex={0}
          aria-label={`${monthName} events and places to explore`}
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 lg:mx-0 lg:grid lg:auto-rows-[260px] lg:grid-cols-4 lg:overflow-visible lg:px-0"
        >
          {events.map((event, index) => (
            <article
              key={event.title}
              className={cn(
                "group relative h-[440px] w-[82%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] shadow-soft sm:w-[46%] lg:h-auto lg:w-auto",
                index === 0 && "lg:col-span-2 lg:row-span-2",
              )}
            >
              <img
                src={event.image}
                alt={event.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-card-shade" />
              <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                <span className="glass-solid rounded-full px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.18em] text-deep-foreground">
                  {event.season}
                </span>
                <span className="rounded-full bg-gradient-gold px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.18em] text-accent-foreground">
                  THIS MONTH
                </span>
              </div>
              <div className="photo-text absolute inset-x-0 bottom-0 p-6 text-deep-foreground">
                <span className="eyebrow glass-solid inline-block rounded-full px-3 py-1 text-[0.6rem] text-gold-soft">
                  {event.category}
                </span>
                <h3
                  className={cn(
                    "mt-2 leading-tight",
                    index === 0 ? "text-4xl sm:text-5xl" : "text-3xl",
                  )}
                >
                  {event.title}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-sm text-deep-foreground/80",
                    index !== 0 && "lg:line-clamp-2",
                  )}
                >
                  {event.description}
                </p>
                <span className="mt-3 flex items-center gap-1.5 text-xs text-gold-soft [&_svg]:size-3.5">
                  <PinIcon /> {event.location}
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          Festival dates and seasonal conditions can change. Please check local information before
          planning your visit.
        </p>
      </div>
    </section>
  );
}
/* ---------------- Explore ---------------- */
/** Three featured guides as equal-size cards. */
