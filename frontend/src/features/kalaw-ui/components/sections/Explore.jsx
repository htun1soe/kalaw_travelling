import { Link } from "../../navigation/NavigationProvider.jsx";
import { ArrowIcon } from "../common/icons.jsx";
import { SectionHeading, container } from "../common/Section.jsx";
import { Button } from "../common/Button.jsx";
import { discoverCards } from "../../data/guides-home.js";
const pad = (n) => String(n).padStart(2, "0");
/* ---------------- Services + intro ---------------- */
/* ---------------- Services + intro ---------------- */

/* ---------------- Explore ---------------- */
/** Three featured guides as equal-size cards. */
export function Explore() {
  return (
    <section id="explore" className="relative py-24 lg:py-32">
      <div className={container}>
        <SectionHeading
          align="center"
          eyebrow="Stories, places & local flavors"
          title={
            <>
              Explore <em className="text-primary-glow">Kalaw</em>
            </>
          }
          description="Find inspiration, wander the highlands, and discover the local flavors of Kalaw."
        />
        <div id="stories" className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
          {discoverCards.map((card, i) => (
            <Link
              key={card.slug}
              to="/experiences/$slug"
              params={{
                slug: card.slug,
              }}
              className="group flex h-full flex-col"
            >
              <div className="relative h-[380px] overflow-hidden rounded-[2rem] shadow-soft lg:h-[440px]">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-tile-shade opacity-75 transition-opacity group-hover:opacity-95" />
                <span className="glass-solid absolute left-5 top-5 rounded-full px-3 py-1.5 text-[0.6rem] font-bold tracking-[0.2em] text-deep-foreground">
                  {card.label}
                </span>
                <span className="photo-text absolute right-5 top-3 font-display text-6xl italic text-deep-foreground/95">
                  {pad(i + 1)}
                </span>
              </div>
              <div className="relative mx-4 -mt-20 flex flex-1 flex-col rounded-2xl bg-card p-6 shadow-luxe transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="text-3xl leading-tight text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{card.description}</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-primary-glow [&_svg]:size-4">
                  {card.action}{" "}
                  <span className="transition-transform group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outlineGold" size="xl">
            <Link
              to="/experiences/$slug"
              params={{
                slug: "hillside-gardens",
              }}
            >
              Hillside gardens
            </Link>
          </Button>
          <Button asChild variant="outlineGold" size="xl">
            <Link
              to="/experiences/$slug"
              params={{
                slug: "photo-spot-6",
              }}
            >
              Mount Ohsi
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
/* ---------------- Stays ---------------- */
