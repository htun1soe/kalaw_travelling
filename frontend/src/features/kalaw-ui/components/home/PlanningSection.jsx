import { Link } from "../../navigation/NavigationProvider.jsx";
import { ArrowRight } from "lucide-react";
import { container } from "../common/Section.jsx";
import { IMG_CEDAR_CABINS } from "../../data/catalog.js";
import { planningLinks, sectionTitle } from "../../data/home.js";
export function PlanningSection({
  items = planningLinks,
  title = "Plan your visit",
  stayImage = IMG_CEDAR_CABINS,
  stayTitle = "Find a highland stay",
  stayDescription = "Browse forest cabins, guesthouses, and garden retreats.",
  staysHref = "/stays",
} = {}) {
  return (
    <section
      aria-labelledby="planning-heading"
      className="border-y border-catalog-sand/65 bg-catalog-cream py-16 sm:py-20"
    >
      <div className={container}>
        <h2 id="planning-heading" className={sectionTitle}>
          {title}
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Link
            to={staysHref}
            className="group relative isolate flex min-h-80 items-end overflow-hidden rounded-2xl bg-catalog-forest p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-8"
          >
            <img
              src={stayImage}
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-20 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-home-stay-shade" />
            <div>
              <h3 className="text-4xl text-white">{stayTitle}</h3>
              <p className="mt-2 text-sm text-white/95">{stayDescription}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold">
                Browse stays <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </div>
          </Link>
          <div className="divide-y divide-catalog-sand/65 rounded-2xl border border-catalog-sand/65 bg-card px-4 sm:px-5">
            {items.map(({ to, icon: Icon, title, description }) => (
              <Link
                key={to}
                to={to}
                className="group flex items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-5 sm:py-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-catalog-cream text-catalog-forest">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-base font-bold text-catalog-forest group-hover:underline">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </span>
                </span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-catalog-olive" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
