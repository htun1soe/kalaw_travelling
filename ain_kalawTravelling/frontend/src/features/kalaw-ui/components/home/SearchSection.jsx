import { Link } from "../../navigation/NavigationProvider.jsx";
import { container } from "../common/Section.jsx";
import { cn } from "../../utils/cn.js";
import { TravelSearch } from "./TravelSearch.jsx";
export function SearchSection({ searchProps } = {}) {
  return (
    <div className={cn(container, "relative -mt-8")}>
      <div className="max-w-4xl">
        <TravelSearch {...searchProps} />
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-catalog-olive">
          <span className="font-bold">Start with</span>
          <Link
            to="/experiences/$slug"
            params={{
              slug: "highland-trails",
            }}
            className="py-2 underline underline-offset-4 hover:text-catalog-forest"
          >
            Pine trails
          </Link>
          <Link
            to="/experiences/$slug"
            params={{
              slug: "pagodas",
            }}
            className="py-2 underline underline-offset-4 hover:text-catalog-forest"
          >
            Pagodas
          </Link>
          <Link to="/stays" className="py-2 underline underline-offset-4 hover:text-catalog-forest">
            Highland stays
          </Link>
        </div>
      </div>
    </div>
  );
}
