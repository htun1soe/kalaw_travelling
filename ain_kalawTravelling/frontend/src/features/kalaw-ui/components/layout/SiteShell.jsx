import { Navbar } from "./Navbar.jsx";
import { SiteFooter } from "./SiteFooter.jsx";
import { useKalaw } from "../../providers/KalawProvider.jsx";
export function SiteShell({ children, navbarProps } = {}) {
  const { user, lang, toggleLang, t } = useKalaw();
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:font-bold focus:text-foreground"
      >
        Skip to content
      </a>
      <Navbar
        user={user}
        lang={lang}
        onToggleLanguage={toggleLang}
        labels={t.nav}
        {...navbarProps}
      />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
