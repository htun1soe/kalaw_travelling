import { Link } from "../../navigation/NavigationProvider.jsx";
import { ArrowRight } from "lucide-react";
export function GuideCard({ guide }) {
  return (
    <article>
      <Link
        to={guide.href ?? "/experiences/$slug"}
        params={{
          slug: guide.slug,
        }}
        className="group block h-full overflow-hidden rounded-2xl border border-catalog-sand/65 bg-card transition-shadow hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="aspect-[4/3] overflow-hidden bg-catalog-stone">
          <img
            src={guide.image}
            alt={guide.alt}
            loading="lazy"
            className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        </div>
        <div className="p-5 sm:p-6">
          <p className="eyebrow text-catalog-olive">{guide.category}</p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="text-3xl text-catalog-forest">{guide.title}</h3>
            <ArrowRight aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-catalog-olive" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{guide.description}</p>
        </div>
      </Link>
    </article>
  );
}
