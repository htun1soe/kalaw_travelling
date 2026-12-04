import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { cn } from "../utils/cn.js";
import { appPathname, siteUrl } from "../../../sitePaths.js";
const NavigationContext = createContext(null);
function subscribeToLocation(listener) {
  window.addEventListener("popstate", listener);
  window.addEventListener("hashchange", listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener("hashchange", listener);
  };
}
function browserLocation() {
  return window.location.href;
}
function serverLocation() {
  return "/";
}
export function NavigationProvider({ children, location, navigate }) {
  const browserUrl = useSyncExternalStore(subscribeToLocation, browserLocation, serverLocation);
  const value = useMemo(() => {
    const url = new URL(location ?? browserUrl, "https://kalaw.local");
    return {
      location: {
        pathname: appPathname(url.pathname),
        hash: url.hash.slice(1),
        search: Object.fromEntries(url.searchParams),
      },
      navigate,
    };
  }, [location, browserUrl, navigate]);
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}
export function buildHref({ to = "/", params = {}, search, hash }) {
  const path = to.replace(/\$([A-Za-z_][A-Za-z_0-9]*)/g, (_match, name) =>
    encodeURIComponent(params[name] ?? ""),
  );
  const url = new URL(path, "https://kalaw.local");
  if (search) {
    url.search = "";
    for (const [key, value] of Object.entries(search)) {
      if (value !== undefined && value !== null && value !== "")
        url.searchParams.set(key, String(value));
    }
  }
  if (hash !== undefined) url.hash = hash;
  return url.origin === "https://kalaw.local" ? url.pathname + url.search + url.hash : url.href;
}
function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) throw new Error("Wrap Kalaw pages in NavigationProvider.");
  return context;
}
export function useLocation({ select = (location) => location } = {}) {
  return select(useNavigation().location);
}
export function useSearch({ select = (search) => search } = {}) {
  return select(useNavigation().location.search);
}
export function useNavigate() {
  const { navigate } = useNavigation();
  return useCallback(
    (options) => {
      const href = typeof options === "string" ? options : buildHref(options);
      if (navigate)
        return navigate(href, {
          replace: Boolean(options.replace),
        });
      if (options.replace) window.location.replace(siteUrl(href));
      else window.location.assign(siteUrl(href));
    },
    [navigate],
  );
}
export const Link = forwardRef(function KalawLink(
  {
    to,
    params,
    search,
    hash,
    activeProps,
    inactiveProps,
    activeOptions,
    className,
    onClick,
    ...props
  },
  ref,
) {
  const { location, navigate } = useNavigation();
  const href = buildHref({
    to,
    params,
    search,
    hash,
  });
  const target = new URL(href, "https://kalaw.local");
  const matchesPath =
    location.pathname === target.pathname ||
    (!activeOptions?.exact &&
      target.pathname !== "/" &&
      location.pathname.startsWith(target.pathname + "/"));
  const matchesSearch =
    activeOptions?.includeSearch === false ||
    [...target.searchParams].every(([key, value]) => String(location.search[key]) === value);
  const active = matchesPath && matchesSearch;
  const stateProps = (active ? activeProps : inactiveProps) ?? {};
  return (
    <a
      {...props}
      {...stateProps}
      ref={ref}
      href={siteUrl(href)}
      aria-current={active ? "page" : undefined}
      className={cn(className, stateProps.className)}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          !navigate ||
          target.origin !== "https://kalaw.local" ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.download !== undefined ||
          (props.target && props.target !== "_self")
        )
          return;
        event.preventDefault();
        void navigate(href, {
          replace: false,
        });
      }}
    />
  );
});
