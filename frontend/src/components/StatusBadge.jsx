const statusStyles = {
  Delivered: "bg-leaf/10 text-leaf ring-leaf/20",
  Shipped: "bg-ocean/10 text-ocean ring-ocean/20",
  Processing: "bg-amber/10 text-amber ring-amber/20",
  Cancelled: "bg-slate-100 text-slate-600 ring-slate-200",
  Refunded: "bg-rose/10 text-rose ring-rose/20",
  Healthy: "bg-leaf/10 text-leaf ring-leaf/20",
  Watch: "bg-amber/10 text-amber ring-amber/20",
  "Low Stock": "bg-rose/10 text-rose ring-rose/20",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200"}`}>
      {status}
    </span>
  );
}
