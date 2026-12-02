import { useId } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "../../navigation/NavigationProvider.jsx";
import { cn } from "../../utils/cn.js";

const AnimatedLink = motion.create(Link);

export function GuideCard({ guide, layout = "standard", showCategory = true, reveal }) {
  const CardLink = reveal ? AnimatedLink : Link;
  const titleId = useId();
  const descriptionId = `${titleId}-description`;
  const featured = layout === "featured";
  const compact = layout === "compact";

  return (
    <article className={cn("min-w-0", featured && "sm:col-span-2 md:col-span-1 md:row-span-2")}>
      <CardLink
        {...reveal}
        to={guide.href ?? "/experiences/$slug"}
        params={{ slug: guide.slug }}
        aria-labelledby={titleId}
        aria-describedby={guide.description ? descriptionId : undefined}
        className={cn(
          "group relative isolate grid h-full min-w-0 overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/60 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-[border-color,box-shadow]",
          featured && "min-h-60 content-end bg-deep sm:min-h-72 md:min-h-84 xl:min-h-100",
          compact && "min-h-28 grid-cols-[31%_minmax(0,1fr)] sm:min-h-32 md:min-h-40 lg:grid-cols-[40%_minmax(0,1fr)]",
          layout === "standard" && "grid-rows-[auto_1fr]",
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden bg-muted",
            featured && "absolute inset-0",
            compact && "m-1.5 rounded-xl sm:m-2",
            layout === "standard" && "aspect-[4/3]",
          )}
        >
          <img
            src={guide.image}
            alt={guide.alt ?? ""}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
          />
        </div>
        <div
          className={cn(
            "relative flex min-w-0 flex-col justify-center [overflow-wrap:anywhere]",
            featured
              ? "bg-explore-caption px-5 pt-16 pb-5 text-deep-foreground sm:px-7 sm:pb-7 lg:px-8 lg:pb-8"
              : "px-3 py-4 text-card-foreground sm:px-4 lg:px-6",
          )}
        >
          {showCategory && guide.category && (
            <p className={cn("eyebrow mb-2", !featured && "text-muted-foreground")}>{guide.category}</p>
          )}
          <div className="flex items-center justify-between gap-2">
            <h3
              id={titleId}
              className={cn(
                "min-w-0 leading-tight",
                featured ? "text-[clamp(2.25rem,4.2vw,3.75rem)]" : "text-[clamp(1.5rem,2.8vw,2.5rem)]",
              )}
            >
              {guide.title}
            </h3>
            <span
              aria-hidden="true"
              className={cn(
                "grid shrink-0 place-items-center rounded-full text-primary-hover group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:bg-primary group-focus-visible:text-primary-foreground motion-safe:transition-colors",
                featured ? "size-10 bg-card sm:size-12" : "size-7 bg-secondary sm:size-8 lg:size-10",
              )}
            >
              <ArrowRight className="size-4 stroke-2 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 lg:size-5" />
            </span>
          </div>
          {guide.description && (
            <p
              id={descriptionId}
              className={cn(
                "mt-1 max-w-prose text-sm leading-relaxed lg:text-base",
                featured ? "text-deep-foreground" : "text-muted-foreground",
              )}
            >
              {guide.description}
            </p>
          )}
        </div>
      </CardLink>
    </article>
  );
}
