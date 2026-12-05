import { TRANSLATIONS } from "../../i18n/translations.js";
import { Link, useLocation } from "../../navigation/NavigationProvider.jsx";
import { Menu, Search, User, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn.js";
import { headerNav } from "../../data/navigation.js";
import { TravelSearch } from "../home/TravelSearch.jsx";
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
  const [searchOpen, setSearchOpen] = useState(false);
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
    setSearchOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);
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
        style={{
          backgroundColor: transparentMode ? "transparent" : "#ffffff",
          color: transparentMode ? "#ffffff" : "#1f3a2e",
        }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
          transparentMode
            ? "bg-transparent text-white"
            : "border-b border-border bg-white text-catalog-forest shadow-xs",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 md:px-10 xl:gap-6">
          <Link
            to="/"
            onClick={closeMenu}
            style={{ color: transparentMode ? "#ffffff" : "#1f3a2e" }}
            className={cn(
              "shrink-0 whitespace-nowrap font-serif text-xl font-semibold tracking-tight sm:text-2xl",
              transparentMode ? "text-white" : "text-catalog-forest",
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
                onClick={closeMenu}
                activeOptions={{
                  includeSearch: false,
                }}
                className={navLinkClass}
                activeProps={{
                  className: transparentMode
                    ? "border-white font-medium text-white"
                    : "border-primary font-medium text-catalog-forest",
                }}
                inactiveProps={{
                  className: transparentMode
                    ? "border-transparent text-white/85 hover:border-white/60 hover:text-white"
                    : "border-transparent text-catalog-forest/80 hover:border-primary/50 hover:text-catalog-forest",
                }}
              >
                {labelFor(item)}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              style={{
                borderColor: transparentMode ? "rgba(255,255,255,0.6)" : undefined,
                color: transparentMode ? "#ffffff" : "#1f3a2e",
              }}
              className={cn(
                "inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors",
                transparentMode
                  ? "border-white/60 bg-transparent text-white hover:border-white hover:bg-white/10"
                  : "border-input bg-white text-catalog-forest hover:border-primary",
              )}
            >
              <Search aria-hidden="true" className="size-4" />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Burmese"
              style={{
                borderColor: transparentMode ? "rgba(255,255,255,0.6)" : undefined,
                color: transparentMode ? "#ffffff" : "#1f3a2e",
                backgroundColor: transparentMode ? "transparent" : "#ffffff",
              }}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center gap-1 rounded-sm border px-2 text-xs whitespace-nowrap transition-colors sm:gap-1.5 sm:px-2.5",
                transparentMode
                  ? "border-white/60 bg-transparent text-white hover:border-white hover:bg-white/10"
                  : "border-input bg-white text-catalog-forest hover:border-primary",
              )}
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

      {searchOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Kalaw"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            backgroundColor: "rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "5.5rem 1rem 1rem",
          }}
        >
          <div style={{ width: "100%", maxWidth: "52rem", position: "relative" }}>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              style={{
                position: "absolute",
                top: "-2.75rem",
                right: 0,
                width: "2.25rem",
                height: "2.25rem",
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.6)",
                backgroundColor: "rgba(0,0,0,0.4)",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X aria-hidden="true" className="size-4" />
            </button>
            <div onSubmit={() => setSearchOpen(false)}>
              <TravelSearch />
            </div>
          </div>
        </div>
      ) : null}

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
