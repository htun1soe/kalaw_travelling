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
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive">
        <XCircle className="w-3.5 h-3.5" />
        <span>{t.bookingStatus.declined}</span>
      </span>
    );
  }
  if (status === "cancelled") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <XCircle className="w-3.5 h-3.5" />
        <span>{t.bookingStatus.cancelled}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-warning">
      <Clock className="w-3.5 h-3.5" />
      <span>{t.bookingStatus.pending_verification}</span>
    </span>
  );
};
