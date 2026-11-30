import { Link } from "../../navigation/NavigationProvider.jsx";
import cloudSea from "../../assets/images/cloud-sea-dawn.jpg";
import { ArrowIcon } from "../common/icons.jsx";
import { container } from "../common/Section.jsx";
import { Button } from "../common/Button.jsx";
import { cn } from "../../utils/cn.js";
/* ---------------- Services + intro ---------------- */
/* ---------------- Services + intro ---------------- */

/* ---------------- Closing CTA ---------------- */
export function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden py-28 text-deep-foreground lg:py-40">
      <img
        src={cloudSea}
        alt="A sea of clouds at dawn seen from a pine-covered highland viewpoint"
        width={1920}
        height={912}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-deep/60" />
      <div className={cn(container, "text-center")}>
        <div className="glass-solid mx-auto max-w-3xl rounded-[2rem] px-6 py-12 shadow-luxe sm:px-12">
          <span className="eyebrow text-gold-soft">Plan your visit</span>
          <h2 className="photo-text mx-auto mt-5 max-w-3xl text-5xl sm:text-7xl">
            Your highland escape <em className="text-gradient-gold">begins here.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-deep-foreground">
            Tell us when you’re coming and what you love — we’ll help you find stays, trails and
            local favorites.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="xl">
              <a href="mailto:hello@kalawtravel.com">
                Email us <ArrowIcon />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/land-sales">Browse land listings</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ---------------- Home: start exploring ---------------- */
