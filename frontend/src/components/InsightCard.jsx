import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

const config = {
  positive: {
    icon: CheckCircle2,
    className: "border-leaf/20 bg-leaf/10 text-leaf",
  },
  warning: {
    icon: AlertTriangle,
    className: "border-amber/20 bg-amber/10 text-amber",
  },
  neutral: {
    icon: Info,
    className: "border-ocean/20 bg-ocean/10 text-ocean",
  },
};

export default function InsightCard({ insight }) {
  const item = config[insight.type] || config.neutral;
  const Icon = item.icon;

  return (
    <article className="rounded-lg border border-line bg-panel p-4 shadow-sm">
      <div className="flex gap-3">
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${item.className}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">{insight.title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted">{insight.message}</p>
        </div>
      </div>
    </article>
  );
}
