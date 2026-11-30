import { cn } from "../../utils/cn.js";
export function KalawTheme({ children, language = "en", className, style }) {
  return (
    <div style={style} lang={language} className={cn("kalaw-ui", className)}>
      {children}
    </div>
  );
}
