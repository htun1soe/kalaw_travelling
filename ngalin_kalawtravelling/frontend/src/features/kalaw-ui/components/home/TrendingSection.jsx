import { Link } from "../../navigation/NavigationProvider.jsx";
import { ArrowRight } from "lucide-react";
import { container } from "../common/Section.jsx";
import { cn } from "../../utils/cn.js";
import { trendingGuides, sectionTitle, textLink } from "../../data/home.js";
import { GuideCard } from "../catalog/GuideCard.jsx";
export function TrendingSection({
  items = trendingGuides,
  title = "Explore Kalaw",
  description,
  moreHref = "/explore",
  moreLabel = "Explore all",
  children,
} = {}) {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className={cn(container, "explore pt-12 pb-20 sm:pt-16 sm:pb-24")}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h2 id="explore-heading" className={sectionTitle}>
            {title}
          </h2>
          {description && <p className="mt-3 text-base text-muted-foreground">{description}</p>}
        </div>
        <Link to={moreHref} className={textLink}>
          {moreLabel} <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((guide) => (
          <GuideCard key={guide.slug} guide={guide} />
        ))}
      </div>
      {children}
    </section>
  );
}
