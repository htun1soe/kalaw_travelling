import { Link } from "../../navigation/NavigationProvider.jsx";
import { MountainMark } from "../common/icons.jsx";
export function Brand({ onClick }) {
  return (
    <Link
      to="/"
      aria-label="Kalaw home"
      onClick={onClick}
      className="group flex items-center gap-3 text-deep-foreground"
    >
      <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold transition-transform duration-500 group-hover:rotate-[-8deg]">
        <MountainMark className="h-5 w-7" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-semibold tracking-[0.18em]">KALAW</span>
        <span className="eyebrow mt-1 text-[0.55rem] text-gold-soft">Shan Highlands</span>
      </span>
    </Link>
  );
}
