import { cn } from "../../utils/cn.js";
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <div className={cn("flex items-center gap-4", align === "center" && "justify-center")}>
        <span className="gold-rule" />
        <span className={cn("eyebrow", tone === "dark" ? "text-gold-soft" : "text-primary-glow")}>
          {eyebrow}
        </span>
        {align === "center" && <span className="gold-rule" />}
      </div>
      <h2
        className={cn(
          "mt-5 text-5xl sm:text-6xl lg:text-7xl",
          tone === "dark" ? "photo-text text-deep-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg",
            tone === "dark" ? "photo-text text-deep-muted" : "text-muted-foreground",
            align === "center" && "mx-auto max-w-xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
export const container = "mx-auto max-w-7xl px-5 sm:px-8";
