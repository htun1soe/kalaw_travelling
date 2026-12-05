import { Link } from "../../navigation/NavigationProvider.jsx";
import stayImage from "../../assets/images/stay-pine-retreat.jpg";
import { ArrowIcon } from "../common/icons.jsx";
import { SectionHeading, container } from "../common/Section.jsx";
import { Button } from "../common/Button.jsx";
import { hotels } from "../../data/guides.js";
import { cn } from "../../utils/cn.js";
/* ---------------- Services + intro ---------------- */
/* ---------------- Services + intro ---------------- */

/* ---------------- Stays ---------------- */
export function Stays() {
  const [fairyland, blueMountain] = hotels;
  return (
    <section
      id="stays"
      className="relative overflow-hidden bg-gradient-navy py-24 text-deep-foreground lg:py-32"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
      <div className={cn(container, "grid items-center gap-16 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <SectionHeading
            tone="dark"
            eyebrow="Highland stays"
            title={
              <>
                Wake up <em className="text-gradient-gold">above the clouds.</em>
              </>
            }
            description="From a pine-forest hideaway to a leafy garden retreat — browse Fairyland and Blue Mountain and choose the setting that feels right for your trip."
          />
          <ul className="mt-8 space-y-4">
            {hotels.map((hotel) => (
              <li
                key={hotel.id}
                className="flex items-center gap-4 border-b border-deep-foreground/10 pb-4"
              >
                <img
                  src={hotel.images[0]}
                  alt=""
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/60"
                />
                <div>
                  <p className="font-display text-2xl">{hotel.name}</p>
                  <p className="text-xs text-deep-muted">{hotel.location}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button asChild variant="gold" size="xl" className="mt-10">
            <Link
              to="/experiences/$slug"
              params={{
                slug: "hotel",
              }}
            >
              Explore the stays <ArrowIcon />
            </Link>
          </Button>
        </div>
        <div className="relative h-[460px] sm:h-[560px] lg:col-span-7">
          <img
            src={stayImage}
            alt="A cozy wooden terrace with tea overlooking misty pine hills at dusk"
            width={1600}
            height={1104}
            loading="lazy"
            className="absolute right-0 top-0 h-[80%] w-[86%] rounded-[2rem] object-cover shadow-luxe"
          />
          {fairyland && (
            <img
              src={fairyland.images[5] ?? fairyland.images[0]}
              alt="Sunrise at Fairyland, Kalaw"
              loading="lazy"
              className="absolute bottom-0 left-0 h-[44%] w-[42%] rounded-[1.5rem] border-[6px] border-deep object-cover shadow-luxe"
            />
          )}
          {blueMountain && (
            <img
              src={blueMountain.images[2] ?? blueMountain.images[0]}
              alt="Mountain view from Blue Mountain, Kalaw"
              loading="lazy"
              className="absolute bottom-[6%] left-[46%] hidden h-[30%] w-[28%] rounded-[1.5rem] border-[6px] border-deep object-cover shadow-luxe sm:block animate-float-slow"
            />
          )}
        </div>
      </div>
    </section>
  );
}
/* ---------------- Festivals & photo spots ---------------- */
