import { formatNumber } from "../utils/formatters";

export default function FunnelChart({ stages = [] }) {
  const max = Math.max(...stages.map((stage) => stage.value), 1);

  return (
    <div className="space-y-4">
      {stages.map((stage, index) => {
        const width = Math.max((stage.value / max) * 100, 8);
        return (
          <div key={stage.name} className="grid gap-2 md:grid-cols-[170px_1fr_120px] md:items-center">
            <div>
              <p className="text-sm font-semibold text-ink">{stage.name}</p>
              <p className="text-xs text-muted">
                {index === 0 ? "Starting audience" : `${stage.dropOffFromPrevious}% drop`}
              </p>
            </div>
            <div className="h-9 overflow-hidden rounded-lg bg-slate-100">
              <div
                className="flex h-full items-center justify-end rounded-lg bg-teal px-3 text-xs font-semibold text-white"
                style={{ width: `${width}%` }}
              >
                {width > 22 ? formatNumber(stage.value) : ""}
              </div>
            </div>
            <p className="text-sm font-semibold text-ink md:text-right">{formatNumber(stage.value)}</p>
          </div>
        );
      })}
    </div>
  );
}
