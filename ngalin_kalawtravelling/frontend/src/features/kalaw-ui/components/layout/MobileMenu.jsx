import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "../../navigation/NavigationProvider.jsx";
import { cn } from "../../utils/cn.js";

export function MobileMenu({ open, onClose, triggerRef, desktopQuery, visibilityClass, signInLabel }) {
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia(desktopQuery);
    const drawer = drawerRef.current;
    const trigger = triggerRef.current;
    const signIn = drawer?.querySelector("a");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    signIn?.focus({ preventScroll: true });

    const onPointerDown = (event) => {
      if (!drawer?.contains(event.target) && !trigger?.contains(event.target)) onClose();
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Tab") {
        const controls = drawer?.querySelectorAll("button, a[href]");
        const first = controls?.[0];
        const last = controls?.[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus({ preventScroll: true });
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus({ preventScroll: true });
        }
      }
    };
    const onFocusIn = (event) => {
      if (!drawer?.contains(event.target)) signIn?.focus({ preventScroll: true });
    };
    const onDesktop = (event) => {
      if (event.matches) onClose();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      desktop.removeEventListener("change", onDesktop);
      document.body.style.overflow = previousOverflow;
      if (trigger?.isConnected && !desktop.matches) trigger.focus({ preventScroll: true });
    };
  }, [open, onClose, triggerRef, desktopQuery]);

  return (
    <div
      className={cn("mobile-menu", visibilityClass)}
      data-state={open ? "open" : "closed"}
      inert={!open}
      aria-hidden={!open}
    >
      <div className="mobile-menu__backdrop" aria-hidden="true" />
      <aside
        ref={drawerRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-label="Mobile navigation"
        className="mobile-menu__panel"
      >
        <div className="mobile-menu__toolbar">
          <button type="button" onClick={onClose} aria-label="Close navigation menu" className="mobile-menu__close">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="mobile-menu__links">
          <Link to="/auth" onClick={onClose} className="mobile-menu__sign-in">
            <span>{signInLabel}</span>
          </Link>
        </nav>
      </aside>
    </div>
  );
}
