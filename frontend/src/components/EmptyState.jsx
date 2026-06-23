import { Inbox } from "lucide-react";

export default function EmptyState({ title = "No data found", message = "Try changing filters or refreshing the app." }) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-panel p-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-muted">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-muted">{message}</p>
    </div>
  );
}
