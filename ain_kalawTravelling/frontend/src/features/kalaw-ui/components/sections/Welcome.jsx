import { SectionHeading, container } from "../common/Section.jsx";
import { kalawImage } from "../../data/guideImages.js";
import { cn } from "../../utils/cn.js";
/* ---------------- Services + intro ---------------- */
/* ---------------- Services + intro ---------------- */

/** Welcome intro with overlapping photos and quick stats. */
export function Welcome() {
  return (
    <section id="welcome" className="relative py-24 lg:py-32">
      <div className={cn(container, "grid items-center gap-16 lg:grid-cols-12")}>
        <div className="relative order-2 h-[420px] sm:h-[520px] lg:order-1 lg:col-span-6">
          <img
            src={kalawImage("clock-tower.jpg")}
            alt="Kalaw clock tower"
            loading="lazy"
            className="absolute left-0 top-0 h-[78%] w-[64%] rounded-[2rem] object-cover shadow-luxe"
          />
          <img
            src={kalawImage("local-zay-3.jpg")}
            alt="Fresh produce at the Kalaw local market"
            loading="lazy"
            className="absolute bottom-0 right-0 h-[62%] w-[54%] rounded-[2rem] border-[6px] border-background object-cover shadow-luxe"
          />
          <div className="absolute bottom-[18%] left-[8%] z-10 rounded-2xl bg-gradient-navy px-6 py-5 text-primary-foreground shadow-luxe animate-float-slow">
            <span className="block font-display text-5xl leading-none text-gold">1,320m</span>
            <span className="eyebrow mt-2 block text-[0.6rem] text-deep-foreground/80">
              above sea level
            </span>
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <SectionHeading
            eyebrow="Welcome to Kalaw"
            title={
              <>
                Slow days in the <em className="text-primary-glow">highlands.</em>
              </>
            }
            description="Kalaw is a hill town of pine-scented trails, colorful morning markets and quiet pagodas. Come for the cool air, stay for the people and the views."
          />
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
            {[
              ["2", "Handpicked highland stays"],
              ["12+", "Places & photo spots"],
              ["6", "Festivals & seasons"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-4xl text-primary sm:text-5xl">{value}</dt>
                <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
/* ---------------- This month ---------------- */
