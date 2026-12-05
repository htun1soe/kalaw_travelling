import { Link } from "../navigation/NavigationProvider.jsx";
import { useState } from "react";
import { ArrowIcon, PinIcon } from "../components/common/icons.jsx";
import { PageHero } from "../components/common/PageHero.jsx";
import { container } from "../components/common/Section.jsx";
import { filterLandListings, landCategories, sampleLandListings } from "../data/guides-home.js";
import { kalawImage } from "../data/guideImages.js";
import { cn } from "../utils/cn.js";
export function LandListingsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All land");
  const [expandedListing, setExpandedListing] = useState(null);
  const visibleListings = filterLandListings(sampleLandListings, category, query);
  return (
    <>
      <PageHero
        image={kalawImage("countryside.jpg")}
        alt="Cultivated countryside in the Shan highlands"
        eyebrow="Kalaw land sales"
        title={
          <>
            Available <em className="text-gradient-gold">land</em>
          </>
        }
        className="min-h-[64svh]"
        aside={
          <div className="glass rounded-2xl p-6">
            <span className="block font-display text-6xl leading-none text-gold">
              {visibleListings.length}
            </span>
            <span className="mt-2 block text-sm text-deep-foreground/80">
              sample {visibleListings.length === 1 ? "plot" : "plots"} around Kalaw
            </span>
          </div>
        }
      >
        <p className="mt-5 max-w-lg text-lg text-deep-foreground/85">
          Browse sample land listings around Kalaw and the Shan highlands.
        </p>
      </PageHero>

      <section className={cn(container, "relative z-10 -mt-10 pb-24 lg:pb-32")}>
        <div className="rounded-[1.75rem] bg-card p-4 shadow-luxe sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="flex h-12 flex-1 items-center gap-3 rounded-full border border-input bg-background px-5 focus-within:ring-2 focus-within:ring-ring">
              <span className="sr-only">Search sample land listings</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5 text-muted-foreground"
              >
                <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                <path
                  d="m16 16 4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                placeholder="Search by land name or location"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>
            <div
              className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1"
              role="group"
              aria-label="Filter land by type"
            >
              {landCategories.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={cn(
                    "h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-all",
                    category === item
                      ? "bg-gradient-navy text-primary-foreground shadow-soft"
                      : "border border-border text-foreground hover:border-gold",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-xl border-l-2 border-gold bg-secondary px-5 py-3 text-sm text-muted-foreground">
          These example plots use sample prices, sizes, and availability.{" "}
          <Link
            to="/real-estate"
            className="font-semibold text-primary underline underline-offset-4"
          >
            Browse the property catalog
          </Link>
          .
        </p>

        {visibleListings.length > 0 ? (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleListings.map((listing) => {
              const open = expandedListing === listing.id;
              return (
                <article
                  key={listing.id}
                  className="group overflow-hidden rounded-[1.75rem] bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={listing.image}
                      alt={listing.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-tile-shade" />
                    <span className="glass absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.6rem] font-bold tracking-[0.18em] text-deep-foreground">
                      SAMPLE · AVAILABLE
                    </span>
                    <span className="absolute right-4 top-4 rounded-full bg-gradient-gold px-3 py-1.5 text-xs font-bold text-accent-foreground">
                      {listing.category}
                    </span>
                    <div className="photo-text absolute bottom-4 left-5 text-deep-foreground">
                      <small className="text-[0.65rem] uppercase tracking-[0.2em] text-deep-foreground/90">
                        Mock asking price
                      </small>
                      <strong className="block font-display text-3xl font-semibold">
                        {listing.price}
                      </strong>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-3xl text-foreground">{listing.title}</h2>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground [&_svg]:size-4 [&_svg]:text-primary-glow">
                      <PinIcon /> {listing.location}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-y border-border py-3 text-sm">
                      <span className="text-muted-foreground">Plot size</span>
                      <strong className="font-semibold text-foreground">{listing.area}</strong>
                    </div>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setExpandedListing(open ? null : listing.id)}
                      className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-navy text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 [&_svg]:size-4"
                    >
                      {open ? "Hide details" : "View details"} <ArrowIcon />
                    </button>
                    {open && (
                      <p className="mt-4 text-sm text-muted-foreground animate-fade-up">
                        {listing.description} This is mock data for layout preview only.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-16 text-center font-display text-3xl text-muted-foreground">
            No sample land matches that search. Try another location or land type.
          </p>
        )}
      </section>
    </>
  );
}
