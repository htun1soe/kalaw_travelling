import { Link } from "../../navigation/NavigationProvider.jsx";
import { BackToExplore } from "../layout/BackToExplore.jsx";
import { container } from "./Section.jsx";
import { cn } from "../../utils/cn.js";
export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  children,
  aside,
  className,
  backTo = "explore",
}) {
  return (
    <section
      className={cn(
        "relative isolate flex min-h-[78svh] flex-col overflow-hidden bg-deep text-deep-foreground",
        className,
      )}
    >
      <img
        key={image}
        src={image}
        alt={alt}
        className="absolute inset-0 -z-20 h-full w-full object-cover animate-kenburns"
      />
      <div className="absolute inset-0 -z-10 bg-hero-shade" />
      <div className="absolute inset-0 -z-10 bg-side-shade opacity-45" />
      <div className={cn(container, "flex w-full flex-1 flex-col pb-28 pt-28 sm:pb-36 sm:pt-32")}>
        {backTo === "home" ? (
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-2 text-sm text-deep-foreground/80 transition-colors hover:text-gold"
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>
        ) : (
          <BackToExplore className="inline-flex w-fit items-center gap-2 text-sm text-deep-foreground/80 transition-colors hover:text-gold">
            <span aria-hidden="true">←</span> Back to Explore Kalaw
          </BackToExplore>
        )}
        <div className="mt-auto grid items-end gap-10 pt-16 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-8">
            <div className="flex items-center gap-4">
              <span className="gold-rule" />
              <span className="eyebrow text-gold-soft">{eyebrow}</span>
            </div>
            <h1 className="mt-5 text-[clamp(3rem,8vw,6.5rem)] leading-[0.92] photo-text">
              {title}
            </h1>
            {children}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
