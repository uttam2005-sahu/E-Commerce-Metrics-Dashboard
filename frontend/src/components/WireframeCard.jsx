export default function WireframeCard({ title, children }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-ink">{title}</h3>
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">{children}</div>
    </article>
  );
}
