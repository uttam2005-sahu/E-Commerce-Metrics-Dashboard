import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CircleDollarSign,
  LineChart,
  Route,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";

const featureItems = [
  { icon: CircleDollarSign, title: "Revenue analytics", text: "Track sales, AOV, refunds, and regional revenue." },
  { icon: Boxes, title: "Product analysis", text: "Compare categories, top products, and stock signals." },
  { icon: Route, title: "Funnel analytics", text: "Monitor visitor to purchase conversion and drop-offs." },
  { icon: Users, title: "Customer insights", text: "Review customer mix, segments, CLV, and retention." },
];

const bars = [72, 54, 86, 48, 67, 91, 61];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f5f7fb]">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal text-white">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-ink">CommercePulse Dashboard</p>
              <p className="text-xs text-muted">E-commerce metrics dashboard</p>
            </div>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-teal"
          >
            Open demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-16">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium text-muted">
            <ShieldCheck className="h-4 w-4 text-teal" />
            Mock data only
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-ink md:text-5xl">
            CommercePulse Dashboard
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            A full-stack e-commerce analytics dashboard for tracking sales, customers, products, funnels, and revenue performance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal/90"
            >
              View dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/prd"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-slate-50"
            >
              Read PRD
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">Revenue Performance</p>
              <p className="text-xs text-muted">Demo analytics snapshot</p>
            </div>
            <LineChart className="h-5 w-5 text-teal" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Revenue", "₹22.4L"],
              ["Orders", "108"],
              ["Conversion", "8.30%"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-line bg-slate-50 p-3">
                <p className="text-xs text-muted">{label}</p>
                <p className="mt-1 text-lg font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex h-56 items-end gap-3 rounded-lg border border-line bg-[#f8fafc] p-4">
            {bars.map((height, index) => (
              <div key={height + index} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-ocean"
                  style={{ height: `${height}%`, opacity: 0.48 + index * 0.06 }}
                />
                <span className="text-xs text-muted">{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg border border-line p-3">
              <ShoppingCart className="h-5 w-5 text-amber" />
              <span className="text-sm font-medium text-ink">Cart abandonment watch</span>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-line p-3">
              <Users className="h-5 w-5 text-teal" />
              <span className="text-sm font-medium text-ink">New vs returning customers</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-10 md:grid-cols-4">
          {featureItems.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="rounded-lg border border-line p-5">
                <Icon className="h-6 w-6 text-teal" />
                <h2 className="mt-4 text-base font-semibold text-ink">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
