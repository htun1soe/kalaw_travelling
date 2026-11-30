import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { useKalaw } from "../../providers/KalawProvider.jsx";
export const StatusLabel = ({ status }) => {
  const { t } = useKalaw();
  if (status === "verified") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-catalog-pine">
        <CheckCircle2 className="w-3.5 h-3.5 text-catalog-moss" />
        <span>{t.bookingStatus.verified}</span>
      </span>
    );
  }
  if (status === "declined") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-catalog-terracotta">
        <XCircle className="w-3.5 h-3.5 text-catalog-terracotta" />
        <span>{t.bookingStatus.declined}</span>
      </span>
    );
  }
  if (status === "cancelled") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-catalog-graphite/60">
        <XCircle className="w-3.5 h-3.5 text-catalog-graphite/50" />
        <span>{t.bookingStatus.cancelled}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-catalog-terracotta">
      <Clock className="w-3.5 h-3.5 text-catalog-terracotta" />
      <span>{t.bookingStatus.pending_verification}</span>
    </span>
  );
};
