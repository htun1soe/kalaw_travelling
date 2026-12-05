import { siteUrl } from "../../../../sitePaths.js";
import { Link } from "../../navigation/NavigationProvider.jsx";
import { ArrowIcon } from "../common/icons.jsx";
import { Brand } from "./Brand.jsx";
export function SiteFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border bg-secondary text-foreground">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-32 h-[26rem] w-[26rem] rounded-full bg-card/40 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow text-primary-hover">Get in touch</span>
            <h2 className="mt-5 text-5xl sm:text-6xl">
              Find your next <em className="text-primary-hover">mountain escape.</em>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Questions about your visit, a stay, or local services? We’d love to hear from you.
            </p>
            <a
              href="mailto:hello@kalawtravel.com"
              className="group mt-8 inline-flex items-center gap-3 border-b border-primary/50 pb-2 font-display text-2xl text-foreground transition-colors hover:text-primary-hover [&_svg]:size-5"
            >
              hello@kalawtravel.com
              <span className="transition-transform group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <FooterCol title="Explore">
              <Link to="/destinations">Explore Kalaw</Link>
              <Link to="/about">About Kalaw</Link>
              <Link to="/journal">Journal</Link>
              <Link to="/festivals">Festivals</Link>
              <Link
                to="/experiences/$slug"
                params={{
                  slug: "pagodas",
                }}
              >
                Pagodas
              </Link>
            </FooterCol>
            <FooterCol title="Plan your visit">
              <Link to="/plan-trip">Trip planner</Link>
              <Link to="/this-month">This month in Kalaw</Link>
              <Link to="/bookings">Bookings</Link>
              <Link to="/stays">Highland stays</Link>
              <Link to="/land-sales">Land listings</Link>
              <Link to="/housing">Housing listings</Link>
              <Link
                to="/experiences/$slug"
                params={{
                  slug: "highland-trails",
                }}
              >
                Trekking
              </Link>
            </FooterCol>
            <FooterCol title="Photo spots">
              <Link
                to="/experiences/$slug"
                params={{
                  slug: "photo-spot-1",
                }}
              >
                Crescent viewpoint
              </Link>
              <Link
                to="/experiences/$slug"
                params={{
                  slug: "photo-spot-2",
                }}
              >
                Sea of clouds
              </Link>
              <Link
                to="/experiences/$slug"
                params={{
                  slug: "photo-spot-6",
                }}
              >
                Mount Ohsi
              </Link>
            </FooterCol>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <Brand />
          <p className="font-display text-xl italic text-primary-hover">
            Discover. Explore. Experience.
          </p>
          <a href={siteUrl("/testing/")} className="text-xs text-muted-foreground hover:text-primary-hover">API testing</a>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Kalaw Travel · Made for slow days in the highlands.
          </p>
        </div>
      </div>
    </footer>
  );
}
function FooterCol({ title, children }) {
  return (
    <div className="flex flex-col gap-3 text-sm text-muted-foreground [&_a]:transition-colors [&_a:hover]:text-primary-hover">
      <h3 className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.28em] text-foreground">
        {title}
      </h3>
      {children}
    </div>
  );
}
/** Link back to the Destinations page. */
