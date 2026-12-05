import { Link } from "../../navigation/NavigationProvider.jsx";
import { useState } from "react";
import festivalNight from "../../assets/images/festival-balloons-night.jpg";
import { ArrowIcon, ChevronIcon } from "../common/icons.jsx";
import { SectionHeading, container } from "../common/Section.jsx";
import { Button } from "../common/Button.jsx";
import { getExperiencePage } from "../../data/guides.js";
import { festivals } from "../../data/guides-home.js";
import { cn } from "../../utils/cn.js";
const pad = (n) => String(n).padStart(2, "0");
/* ---------------- Services + intro ---------------- */
/* ---------------- Services + intro ---------------- */

/* ---------------- Festivals & photo spots ---------------- */
export function Festivals() {
  const [active, setActive] = useState(0);
  const festival = festivals[active] ?? festivals[0];
  const change = (dir) => setActive((c) => (c + dir + festivals.length) % festivals.length);
  const photoSpots = [1, 2, 3, 4, 5, 6].flatMap((n) => {
    const page = getExperiencePage(`photo-spot-${n}`);
    return page
      ? [
          {
            slug: `photo-spot-${n}`,
            page,
          },
        ]
      : [];
  });
  return (
    <section
      id="festivals"
      className="relative isolate overflow-hidden bg-deep py-24 text-deep-foreground lg:py-32"
    >
      <img
        src={festivalNight}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 -z-10 bg-section-shade" />
      <div className={container}>
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Celebrate & discover"
          title={
            <>
              Festivals, events <em className="text-gradient-gold">&amp; photo spots</em>
            </>
          }
          description="Explore Shan State celebrations through the year and find beautiful places to photograph around Kalaw."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div
            className="relative overflow-hidden rounded-[2rem] shadow-luxe lg:col-span-7"
            role="region"
            aria-roledescription="carousel"
            aria-label="Festivals and seasonal events around Kalaw"
          >
            <div key={active} className="relative h-[460px] animate-fade-up sm:h-[540px]">
              <img
                src={festival.image}
                alt={festival.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-card-shade" />
              <div className="photo-text absolute inset-x-0 bottom-0 p-7 sm:p-10">
                <span className="eyebrow glass-solid inline-block w-fit rounded-full px-3 py-1 text-gold-soft">
                  {festival.label}
                </span>
                <h3 className="mt-3 text-4xl sm:text-6xl">{festival.title}</h3>
                <p className="mt-3 max-w-md text-deep-foreground/80">{festival.description}</p>
                <Link
                  to="/experiences/$slug"
                  params={{
                    slug: `festival-${active + 1}`,
                  }}
                  className="mt-6 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-sm font-semibold text-gold [&_svg]:size-4"
                >
                  Read the festival guide <ArrowIcon />
                </Link>
              </div>
            </div>
            <div className="absolute right-5 top-5 flex gap-2">
              <Button
                variant="glass"
                size="round"
                aria-label="Previous festival"
                onClick={() => change(-1)}
              >
                <ChevronIcon direction="left" />
              </Button>
              <Button
                variant="glass"
                size="round"
                aria-label="Next festival"
                onClick={() => change(1)}
              >
                <ChevronIcon direction="right" />
              </Button>
            </div>
          </div>

          <ol className="flex flex-col gap-2 lg:col-span-5">
            {festivals.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active ? "true" : undefined}
                  className={cn(
                    "group flex w-full items-center gap-5 rounded-2xl px-5 py-4 text-left transition-all duration-500",
                    i === active ? "glass" : "hover:bg-deep-foreground/5",
                  )}
                >
                  <span
                    className={cn(
                      "font-display text-3xl italic transition-colors",
                      i === active ? "text-gold" : "text-deep-foreground/40",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-2xl leading-tight">{item.title}</span>
                    <span className="mt-1 block text-[0.65rem] font-bold tracking-[0.2em] text-deep-muted">
                      {item.label}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <h3 className="text-4xl sm:text-5xl">Photo spots</h3>
            <span className="hidden text-sm text-deep-muted sm:block">Swipe to explore →</span>
          </div>
          <div className="no-scrollbar -mx-5 mt-8 flex snap-x gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
            {photoSpots.map(({ slug, page }) => (
              <Link
                key={slug}
                to="/experiences/$slug"
                params={{
                  slug,
                }}
                className="group relative h-72 w-60 shrink-0 snap-start overflow-hidden rounded-[1.5rem]"
              >
                <img
                  src={page.image}
                  alt={page.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-card-shade" />
                <div className="photo-text absolute inset-x-0 bottom-0 p-5">
                  <span className="eyebrow glass-solid inline-block w-fit rounded-full px-2.5 py-1 text-[0.55rem] text-gold-soft">
                    {page.label}
                  </span>
                  <p className="mt-1 font-display text-2xl leading-tight">{page.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
/* ---------------- Closing CTA ---------------- */
