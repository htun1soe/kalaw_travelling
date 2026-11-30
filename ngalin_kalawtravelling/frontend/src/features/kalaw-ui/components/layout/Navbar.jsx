import { TRANSLATIONS } from "../../i18n/translations.js";
import { Link, useLocation, useNavigate } from "../../navigation/NavigationProvider.jsx";
import { Menu, Search, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn.js";
import { additionalNav, headerNav } from "../../data/navigation.js";
export function Navbar({
  user = null,
  lang = "en",
  onToggleLanguage,
  labels,
  links = headerNav,
  extraLinks = additionalNav,
} = {}) {
  const t = {
    nav: labels ?? TRANSLATIONS[lang].nav,
  };
  const toggleLang = () => onToggleLanguage?.();
  const pathname = useLocation({
    select: (location) => location.pathname,
  });
  const navigate = useNavigate();
  const [panel, setPanel] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const searchButtonRef = useRef(null);
  const menuButtonRef = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setPanel(null);
  }, [pathname]);
  useEffect(() => {
    if (!panel) return;
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setPanel(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [panel]);
  const transparentMode = pathname === "/" && !scrolled && !panel;
  const desktopVisibility = lang === "my" ? "hidden 2xl:flex" : "hidden xl:flex";
  const mobileVisibility = lang === "my" ? "2xl:hidden" : "xl:hidden";
  const closePanels = () => setPanel(null);
  const togglePanel = (name) => setPanel((current) => (current === name ? null : name));
  const labelFor = (item) => t.nav[item.key] ?? item.label;
  const navLinkClass =
    "shrink-0 whitespace-nowrap border-b pb-0.5 text-sm transition-colors duration-150";
  function handleQuickSearch(event) {
    event.preventDefault();
    closePanels();
    const query = searchTerm.trim();
    void navigate({
      to: "/explore",
      search: query
        ? {
            q: query,
          }
        : {},
    });
  }
  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        transparentMode
          ? "bg-navbar-shade text-deep-foreground"
          : "border-b border-border bg-catalog-alabaster/95 text-foreground backdrop-blur-sm",
      )}
      onKeyDown={(event) => {
        if (event.key === "Escape" && panel) {
          (panel === "search" ? searchButtonRef : menuButtonRef).current?.focus();
          closePanels();
        }
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 md:px-10 xl:gap-6">
        <Link
          to="/"
          onClick={closePanels}
          className={cn(
            "shrink-0 whitespace-nowrap font-serif text-xl font-semibold tracking-tight sm:text-2xl",
            transparentMode ? "text-deep-foreground" : "text-primary",
          )}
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
              onClick={closePanels}
              activeOptions={{
                includeSearch: false,
              }}
              className={navLinkClass}
              activeProps={{
                className: transparentMode
                  ? "border-gold-soft text-deep-foreground"
                  : "border-catalog-brass font-medium text-primary",
              }}
              inactiveProps={{
                className: transparentMode
                  ? "border-transparent text-deep-foreground/85 hover:border-gold-soft/60 hover:text-deep-foreground"
                  : "border-transparent text-foreground/80 hover:border-catalog-brass/50 hover:text-primary",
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
            className={cn(
              "inline-flex min-h-10 shrink-0 items-center gap-1 rounded-sm border px-2 text-xs whitespace-nowrap transition-colors sm:gap-1.5 sm:px-2.5",
              transparentMode
                ? "border-gold-soft/50 text-deep-foreground hover:bg-deep-foreground/10"
                : "border-catalog-brass/40 text-primary hover:border-primary",
            )}
          >
            <span
              className={
                lang === "en" ? "font-semibold underline underline-offset-4" : "opacity-65"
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
                lang === "my" ? "font-semibold underline underline-offset-4" : "opacity-65"
              }
            >
              မြန်မာ
            </span>
          </button>

          <button
            ref={searchButtonRef}
            type="button"
            onClick={() => togglePanel("search")}
            aria-label={t.nav.searchBtn}
            aria-expanded={panel === "search"}
            aria-controls="site-search"
            className={cn(
              "grid size-10 place-items-center rounded-sm transition-colors",
              transparentMode
                ? "text-deep-foreground hover:bg-deep-foreground/10"
                : "text-primary hover:bg-secondary",
            )}
          >
            <Search aria-hidden="true" className="size-4" />
          </button>

          <Link
            to={user ? "/profile" : "/auth"}
            onClick={closePanels}
            aria-label={user ? t.nav.profile : t.nav.signIn}
            className={cn(
              "hidden min-h-10 shrink-0 items-center gap-2 rounded-sm px-4 text-xs font-medium tracking-wide whitespace-nowrap transition-colors sm:inline-flex",
              transparentMode
                ? "bg-catalog-alabaster text-primary hover:bg-gold-soft"
                : "bg-primary text-primary-foreground hover:bg-catalog-brass",
            )}
          >
            <User aria-hidden="true" className="size-3.5" />
            <span className="max-w-24 truncate">
              {user ? user.name.split(" ")[0] : t.nav.signIn}
            </span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => togglePanel("mobile")}
            aria-label="Toggle navigation menu"
            aria-expanded={panel === "mobile"}
            aria-controls="mobile-navigation"
            className={cn(
              "grid size-10 place-items-center rounded-sm",
              mobileVisibility,
              transparentMode ? "text-deep-foreground" : "text-primary",
            )}
          >
            {panel === "mobile" ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      {panel === "search" && (
        <div className="border-t border-border bg-catalog-alabaster text-foreground">
          <form
            id="site-search"
            role="search"
            aria-label="Search travel catalog"
            onSubmit={handleQuickSearch}
            className="mx-auto flex max-w-[1360px] items-center gap-3 px-4 py-4 sm:gap-4 sm:px-6 md:px-10"
          >
            <Search
              aria-hidden="true"
              className="hidden size-4 shrink-0 text-muted-foreground sm:block"
            />
            <input
              type="search"
              autoFocus
              name="q"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label={t.nav.searchPlaceholder}
              placeholder={t.nav.searchPlaceholder}
              maxLength={100}
              className="min-h-11 min-w-0 flex-1 rounded-sm border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
            <button
              type="submit"
              className="min-h-11 shrink-0 rounded-sm bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:bg-catalog-brass"
            >
              {t.nav.searchBtn}
            </button>
          </form>
        </div>
      )}

      {panel === "mobile" && (
        <div
          className={cn(
            mobileVisibility,
            "max-h-[calc(100svh-4rem)] space-y-4 overflow-y-auto overscroll-contain border-t border-border bg-catalog-alabaster px-6 py-6 text-foreground",
          )}
        >
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm"
          >
            {[...links, ...extraLinks].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closePanels}
                activeOptions={{
                  includeSearch: false,
                }}
                activeProps={{
                  className: "border-catalog-brass font-semibold text-primary",
                }}
                className="flex min-h-11 items-center border-b border-border py-2 hover:text-catalog-brass"
              >
                {labelFor(item)}
              </Link>
            ))}
            <Link
              to="/plan-trip"
              onClick={closePanels}
              className="flex min-h-11 items-center border-b border-border py-2"
            >
              {t.nav.planTrip}
            </Link>
            <Link
              to="/bookings"
              onClick={closePanels}
              className="flex min-h-11 items-center border-b border-border py-2"
            >
              {t.nav.bookings}
            </Link>
          </nav>
          <div className="flex items-center gap-3 pt-2">
            <Link
              to={user ? "/profile" : "/auth"}
              onClick={closePanels}
              className="flex min-h-11 flex-1 items-center justify-center rounded-sm bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
            >
              {user ? user.name.split(" ")[0] : t.nav.signIn}
            </Link>
            {user?.role === "admin" && (
              <Link
                to="/admin"
                onClick={closePanels}
                className="flex min-h-11 items-center rounded-sm border border-primary px-4 py-2.5 text-sm font-medium text-primary"
              >
                Admin
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
