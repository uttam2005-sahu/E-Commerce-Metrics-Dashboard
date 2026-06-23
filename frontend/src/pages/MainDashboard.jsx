import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BadgePercent, CircleDollarSign, PackageCheck, RotateCcw, ShoppingBag, ShoppingCart, Users } from "lucide-react";
import { dashboardApi } from "../api/api";
import ChartCard from "../components/ChartCard";
import InsightCard from "../components/InsightCard";
import LoadingSpinner from "../components/LoadingSpinner";
import MetricCard from "../components/MetricCard";
import { compactCurrency, formatCurrency, formatNumber, formatPercent } from "../utils/formatters";

const pieColors = ["#0f766e", "#2563eb", "#d97706", "#e11d48", "#16a34a"];

export default function MainDashboard() {
  const [data, setData] = useState(null);
  const [executive, setExecutive] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([dashboardApi.overview(), dashboardApi.insights()])
      .then(([overviewResponse, insightResponse]) => {
        setData(overviewResponse.data);
        setExecutive(insightResponse.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return <LoadingSpinner />;
  }

  const metrics = data.metrics;

  return (
    <div className="page-shell space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal">CommercePulse Dashboard</p>
          <h1 className="mt-1 text-3xl font-semibold text-ink">Business performance overview</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            Revenue, orders, conversion, customers, refunds, cart abandonment, and product performance from seeded demo data.
          </p>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Net revenue" value={formatCurrency(metrics.revenue)} detail="Cancelled and refunded orders excluded" icon={CircleDollarSign} tone="teal" />
        <MetricCard title="Total orders" value={formatNumber(metrics.totalOrders)} detail={`${formatNumber(metrics.netOrders)} net fulfilled orders`} icon={ShoppingBag} tone="blue" />
        <MetricCard title="Average order value" value={formatCurrency(metrics.averageOrderValue)} detail="Revenue divided by net orders" icon={PackageCheck} tone="green" />
        <MetricCard title="Conversion rate" value={formatPercent(metrics.conversionRate)} detail={`${formatPercent(metrics.cartAbandonment)} cart abandonment`} icon={BadgePercent} tone="amber" />
        <MetricCard title="Refund rate" value={formatPercent(metrics.refundRate)} detail="Refunded orders as share of all orders" icon={RotateCcw} tone="rose" />
        <MetricCard title="Customers" value={formatNumber(metrics.totalCustomers)} detail={`${formatPercent(metrics.returningRate)} returning customer rate`} icon={Users} tone="teal" />
        <MetricCard title="Carts abandoned" value={formatPercent(metrics.cartAbandonment)} detail="Opportunity for recovery campaigns" icon={ShoppingCart} tone="amber" />
        <MetricCard title="Executive conversion" value={formatPercent(executive?.executiveSummary?.conversionRate)} detail="Latest month visitor to purchase rate" icon={BadgePercent} tone="blue" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <ChartCard title="Revenue trend" subtitle="Monthly net revenue from demo orders">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.revenueTrend}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f766e" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#0f766e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={compactCurrency} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Area type="monotone" dataKey="revenue" stroke="#0f766e" fill="url(#revenueFill)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Order status mix" subtitle="Operational status distribution">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.statusBreakdown} dataKey="value" nameKey="name" innerRadius={58} outerRadius={98} paddingAngle={3}>
                  {data.statusBreakdown.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <ChartCard title="Category revenue" subtitle="Which categories are generating sales">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.categoryRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="category" />
                <YAxis tickFormatter={compactCurrency} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Top products" subtitle="Best sellers by net revenue">
          <div className="space-y-3">
            {data.topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center justify-between gap-4 rounded-lg border border-line p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {index + 1}. {product.name}
                  </p>
                  <p className="text-xs text-muted">{product.category} · {formatNumber(product.units)} units</p>
                </div>
                <p className="shrink-0 text-sm font-semibold text-ink">{formatCurrency(product.revenue)}</p>
              </div>
            ))}
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {data.insights.slice(0, 3).map((insight) => (
          <InsightCard key={insight.title} insight={insight} />
        ))}
      </section>
    </div>
  );
}
