export default function MetricCard({ title, value, detail, icon: Icon, tone = "blue" }) {
  const toneClasses = {
    blue: "border-ocean/20 bg-ocean/10 text-ocean",
    teal: "border-teal/20 bg-teal/10 text-teal",
    green: "border-leaf/20 bg-leaf/10 text-leaf",
    amber: "border-amber/20 bg-amber/10 text-amber",
    rose: "border-rose/20 bg-rose/10 text-rose",
  };

  return (
    <div className="rounded-lg border border-line bg-panel p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{value}</p>
        </div>
        {Icon ? (
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${toneClasses[tone]}`}>
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
      </div>
      {detail ? <p className="mt-3 text-sm text-muted">{detail}</p> : null}
    </div>
  );
}
