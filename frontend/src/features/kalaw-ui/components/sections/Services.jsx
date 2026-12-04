import { Link } from "../../navigation/NavigationProvider.jsx";
import { ArrowIcon } from "../common/icons.jsx";
import { container } from "../common/Section.jsx";
import { cn } from "../../utils/cn.js";
/* ---------------- Services + intro ---------------- */
/* ---------------- Services + intro ---------------- */
const serviceIcons = {
  stays: <path d="M3 19V6m0 9h18v4M3 11h7a3 3 0 0 1 3 3v1m0-4h5a3 3 0 0 1 3 3v1M6 9h1" />,
  land: <path d="m3 6.5 6-2.5 6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Zm6-2.5v13.5m6-11V20" />,
  rentals: <path d="M3 15v-4l2-5h14l2 5v4m-18 0h18m-16 0v3m14-3v3M5 11h14M7 6l1-3h8l1 3" />,
  trek: (
    <path d="m12.5 7-2 5 4 2-1.5 6M12 8l4 4 3 1m-9-1-3 6m13-10v14M3 21h18M14 2.7a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z" />
  ),
};
function ServiceIcon({ name }) {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-navy text-gold transition-transform duration-500 group-hover:rotate-[-10deg]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        {serviceIcons[name]}
      </svg>
    </span>
  );
}
export function Services() {
  const cardClass =
    "group flex items-center gap-4 rounded-2xl bg-card p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe";
  const body = (title, action) => (
    <span className="min-w-0">
      <strong className="block font-display text-2xl font-semibold leading-none text-foreground">
        {title}
      </strong>
      <span className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-primary-glow [&_svg]:size-3.5">
        {action} <ArrowIcon />
      </span>
    </span>
  );
  return (
    <section id="services" aria-label="Services" className="relative">
      <div className={cn(container, "relative z-10 -mt-8 sm:-mt-12")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/experiences/$slug"
            params={{
              slug: "hotel",
            }}
            className={cardClass}
          >
            <ServiceIcon name="stays" />
            {body("Highland stays", "Hotel galleries")}
          </Link>
          <Link to="/land-sales" className={cardClass}>
            <ServiceIcon name="land" />
            {body("Land listings", "Browse plots")}
          </Link>
          <Link to="/rentals" className={cardClass}>
            <ServiceIcon name="rentals" />
            {body("Rentals", "Browse vehicles")}
          </Link>
          <Link
            to="/experiences/$slug"
            params={{
              slug: "highland-trails",
            }}
            className={cardClass}
          >
            <ServiceIcon name="trek" />
            {body("Trekking", "Hiking trails")}
          </Link>
        </div>
      </div>
    </section>
  );
}
/** Welcome intro with overlapping photos and quick stats. */
