import { Users } from "lucide-react";
import { formatCurrency, formatNumber } from "../utils/formatters";

export default function CustomerSegmentCard({ segment }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">{segment.segment}</h3>
          <p className="text-xs text-muted">{formatNumber(segment.customers)} customers</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-muted">Revenue</p>
          <p className="font-semibold text-ink">{formatCurrency(segment.revenue)}</p>
        </div>
        <div>
          <p className="text-muted">Avg spend</p>
          <p className="font-semibold text-ink">{formatCurrency(segment.avgSpend)}</p>
        </div>
      </div>
    </article>
  );
}
