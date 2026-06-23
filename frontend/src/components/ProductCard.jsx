import { Package } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { formatCurrency, formatNumber, formatPercent } from "../utils/formatters";

export default function ProductCard({ product }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ocean/10 text-ocean">
            <Package className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-ink">{product.name}</h3>
            <p className="text-xs text-muted">{product.category}</p>
          </div>
        </div>
        <StatusBadge status={product.stockStatus} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-muted">Revenue</p>
          <p className="font-semibold text-ink">{formatCurrency(product.revenue)}</p>
        </div>
        <div>
          <p className="text-muted">Units</p>
          <p className="font-semibold text-ink">{formatNumber(product.orderedUnits)}</p>
        </div>
        <div>
          <p className="text-muted">PDP conversion</p>
          <p className="font-semibold text-ink">{formatPercent(product.conversionRate)}</p>
        </div>
        <div>
          <p className="text-muted">Stock</p>
          <p className="font-semibold text-ink">{formatNumber(product.stock)}</p>
        </div>
      </div>
    </article>
  );
}
