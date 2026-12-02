import { TRANSLATIONS } from "../../i18n/translations.js";
import { Link, useLocation } from "../../navigation/NavigationProvider.jsx";
import { Menu, User, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn.js";
import { headerNav } from "../../data/navigation.js";
import { MobileMenu } from "./MobileMenu.jsx";
export function Navbar({
  user = null,
  lang = "en",
  onToggleLanguage,
  labels,
  links = headerNav,
} = {}) {
  const t = {
    nav: labels ?? TRANSLATIONS[lang].nav,
  };
  const toggleLang = () => onToggleLanguage?.();
  const pathname = useLocation({
    select: (location) => location.pathname,
  });
  const menuKey = `${lang}:${pathname}`;
  const [openMenuKey, setOpenMenuKey] = useState(null);
  const menuOpen = openMenuKey === menuKey;
  const desktopQuery = lang === "my" ? "(min-width: 96rem)" : "(min-width: 80rem)";

  // A new page or language starts with the mobile menu closed.
  if (openMenuKey !== null && !menuOpen) setOpenMenuKey(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const transparentMode = pathname === "/" && !scrolled && !menuOpen;
  const desktopVisibility = lang === "my" ? "hidden 2xl:flex" : "hidden xl:flex";
  const mobileVisibility = lang === "my" ? "2xl:hidden" : "xl:hidden";
  const closeMenu = useCallback(() => setOpenMenuKey(null), []);
  const labelFor = (item) => t.nav[item.key] ?? item.label;
  const navLinkClass =
    "shrink-0 whitespace-nowrap border-b pb-0.5 text-sm transition-colors duration-150";
  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
          transparentMode
            ? "bg-navbar-shade text-foreground"
            : "border-b border-border bg-catalog-alabaster/95 text-foreground backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 md:px-10 xl:gap-6">
          <Link
            to="/"
            onClick={closeMenu}
            className="shrink-0 whitespace-nowrap font-serif text-xl font-semibold tracking-tight text-primary-hover sm:text-2xl"
          >
            Kalaw Travel
          </Link>

          <nav
            className={cn(desktopVisibility, "items-center gap-4")}
            aria-label="Primary navigation"
          >
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                activeOptions={{
                  includeSearch: false,
                }}
                className={navLinkClass}
                activeProps={{
                  className: "border-primary font-medium text-primary-hover",
                }}
                inactiveProps={{
                  className: "border-transparent text-foreground hover:border-primary/50 hover:text-primary-hover",
                }}
              >
                {labelFor(item)}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Burmese"
              className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-sm border border-input bg-card/80 px-2 text-xs whitespace-nowrap text-primary-hover transition-colors hover:border-primary hover:bg-card sm:gap-1.5 sm:px-2.5"
            >
              <span
                className={
                  lang === "en" ? "font-semibold underline underline-offset-4" : "opacity-90"
                }
              >
                EN
              </span>
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
              <span
                lang="my"
                className={
                  lang === "my" ? "font-semibold underline underline-offset-4" : "opacity-90"
                }
              >
                မြန်မာ
              </span>
            </button>

            <Link
              to={user ? "/profile" : "/auth"}
              onClick={closeMenu}
              aria-label={user ? t.nav.profile : t.nav.signIn}
              className="hidden min-h-10 shrink-0 items-center gap-2 rounded-sm bg-primary px-4 text-xs font-medium tracking-wide whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary-hover sm:inline-flex"
            >
              <User aria-hidden="true" className="size-3.5" />
              <span className="max-w-24 truncate">
                {user ? user.name.split(" ")[0] : t.nav.signIn}
              </span>
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                if (!window.matchMedia(desktopQuery).matches) {
                  setOpenMenuKey((current) => (current === menuKey ? null : menuKey));
                }
              }}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-haspopup="dialog"
              className={cn("grid size-11 place-items-center rounded-sm text-primary-hover", mobileVisibility)}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        triggerRef={menuButtonRef}
        desktopQuery={desktopQuery}
        visibilityClass={mobileVisibility}
        signInLabel={t.nav.signIn}
      />
    </>
  );
}
