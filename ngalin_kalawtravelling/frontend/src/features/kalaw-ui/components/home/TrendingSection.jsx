import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "../../navigation/NavigationProvider.jsx";
import { trendingGuides, sectionTitle, textLink } from "../../data/home.js";
import { cn } from "../../utils/cn.js";
import { revealOnScroll } from "../../utils/scrollReveal.js";
import { GuideCard } from "../catalog/GuideCard.jsx";
import { container } from "../common/Section.jsx";

export function TrendingSection({
  items = trendingGuides,
  title = <>Explore <em className="font-normal text-primary">Kalaw</em></>,
  description,
  moreHref = "/explore",
  moreLabel = "Explore all",
  children,
} = {}) {
  const reducedMotion = useReducedMotion();
  const reveal = !reducedMotion && typeof IntersectionObserver === "function" ? revealOnScroll : undefined;
  const layouts = items.length === 3 ? ["featured", "compact", "compact"] : null;

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className={cn(container, "explore mt-12 scroll-mt-24 pb-20 sm:mt-16 sm:pb-24")}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:gap-x-6">
        <motion.h2
          {...reveal}
          id="explore-heading"
          className={cn(sectionTitle, "text-[clamp(2.125rem,5.6vw,4.5rem)]")}
        >
          {title}
        </motion.h2>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-border sm:block" />
        <Link to={moreHref} className={textLink}>
          {moreLabel} <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      {description && (
        <motion.p {...reveal} custom={0.12} className="mt-3 max-w-2xl text-base text-muted-foreground">
          {description}
        </motion.p>
      )}
      <div
        className={cn(
          "explore-cards mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:gap-5",
          layouts ? "md:grid-cols-[1.16fr_1fr]" : "lg:grid-cols-3",
        )}
      >
        {items.map((guide, index) => (
          <GuideCard
            key={guide.slug}
            guide={guide}
            layout={layouts?.[index]}
            showCategory={items !== trendingGuides}
            reveal={reveal && { ...reveal, custom: Math.min(index, 2) * 0.12, whileFocus: "focused" }}
          />
        ))}
      </div>
      {children}
    </section>
  );
}
