import { Link } from "../../navigation/NavigationProvider.jsx";
/** Link back to the Destinations page. */
export function BackToExplore({ className, children }) {
  return (
    <Link className={className} to="/destinations">
      {children}
    </Link>
  );
}
