import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "../../navigation/NavigationProvider.jsx";
import { trendingGuides, sectionTitle, textLink } from "../../data/home.js";
import festivalNightImage from "../../assets/images/festival-balloons-night.jpg";
import { cn } from "../../utils/cn.js";
import { revealOnScroll } from "../../utils/scrollReveal.js";
import { container } from "../common/Section.jsx";
import "./TrendingSection.css";

const SEASONAL_TILE = {
  slug: "this-month",
  href: "/this-month",
  title: "See what’s in season",
  description: "Find seasonal walks, blooms, and festivals.",
  image: festivalNightImage,
  alt: "Hot air balloons glowing against the night sky during Kalaw’s festival season",
};

const TILE_LAYOUTS = [
  "explore-bento-tile--large",
  "explore-bento-tile--wide",
  "",
  "",
];

const TILE_TAGS = {
  "places-to-visit": "Start here",
  restaurants: "Local favourite",
};

export function TrendingSection({
  items = trendingGuides,
  title = (
    <>
      Explore <em className="font-normal text-primary">Kalaw</em>
    </>
  ),
  description = "Pine trails, hillside kitchens, quiet lodges, and seasonal highland moments.",
  moreHref = "/explore",
  moreLabel = "Explore all",
  children,
} = {}) {
  const reducedMotion = useReducedMotion();
  const reveal =
    !reducedMotion && typeof IntersectionObserver === "function"
      ? revealOnScroll
      : undefined;

  const tiles =
    items === trendingGuides ? [...items, SEASONAL_TILE] : items;

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className={cn(
        container,
        "explore scroll-mt-24 py-16 sm:py-24",
      )}
    >
      <p className="mb-2 text-xs font-bold tracking-[0.18em] text-primary uppercase">
        Discover the highlands
      </p>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:gap-x-6">
        <motion.h2
          {...reveal}
          id="explore-heading"
          className={cn(sectionTitle, "text-[clamp(2.125rem,5.6vw,4.5rem)]")}
        >
          {title}
        </motion.h2>
        <span
          aria-hidden="true"
          className="hidden h-px flex-1 bg-border sm:block"
        />
        <Link to={moreHref} className={textLink}>
          {moreLabel} <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {description && (
        <motion.p
          {...reveal}
          custom={0.12}
          className="mt-3 max-w-2xl text-base text-muted-foreground"
        >
          {description}
        </motion.p>
      )}

      <div className="explore-bento-grid mt-8 sm:mt-10">
        {tiles.map((tile, index) => {
          const number = String(index + 1).padStart(2, "0");
          const tag = TILE_TAGS[tile.slug];
          const layoutClass = TILE_LAYOUTS[index] ?? "";

          return (
            <Link
              key={tile.slug}
              to={tile.href}
              className={cn(
                "explore-bento-tile focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                layoutClass,
              )}
            >
              <img
                src={tile.image}
                alt={tile.alt}
                loading="lazy"
                className="explore-bento-tile__img"
              />
              <div aria-hidden="true" className="explore-bento-tile__shade" />

              <div className="explore-bento-tile__top">
                <span className="explore-bento-tile__num">{number}</span>
                {tag ? (
                  <span className="explore-bento-tile__pill">{tag}</span>
                ) : null}
              </div>

              <div className="explore-bento-tile__bottom">
                <div className="min-w-0">
                  <h3 className="explore-bento-tile__title font-serif">
                    {tile.title}
                  </h3>
                  <p className="explore-bento-tile__desc">{tile.description}</p>
                </div>
                <span aria-hidden="true" className="explore-bento-tile__arrow">
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {children}
    </section>
  );
}
