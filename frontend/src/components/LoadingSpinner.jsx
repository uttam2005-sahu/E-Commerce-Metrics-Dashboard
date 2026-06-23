export default function LoadingSpinner({ label = "Loading data" }) {
  return (
    <div className="flex min-h-[280px] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-teal" />
        <p className="mt-3 text-sm font-medium text-muted">{label}</p>
      </div>
    </div>
  );
}
