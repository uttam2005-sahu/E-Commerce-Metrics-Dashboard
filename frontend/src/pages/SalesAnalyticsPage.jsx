import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CircleDollarSign, MapPinned, ShoppingBag, TrendingUp } from "lucide-react";
import { salesApi } from "../api/api";
import ChartCard from "../components/ChartCard";
import InsightCard from "../components/InsightCard";
import LoadingSpinner from "../components/LoadingSpinner";
import MetricCard from "../components/MetricCard";
import { compactCurrency, formatCurrency, formatNumber } from "../utils/formatters";

export default function SalesAnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    salesApi.analytics().then((response) => setData(response.data));
  }, []);

  if (!data) {
    return <LoadingSpinner label="Loading sales analytics" />;
  }

  return (
    <div className="page-shell space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal">Sales analytics</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">Revenue trends and regional performance</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Track monthly revenue, daily sales movement, order volume, traffic channels, and region-wise sales.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Revenue" value={formatCurrency(data.summary.revenue)} detail={`${data.summary.growthRate}% latest month growth`} icon={CircleDollarSign} tone="teal" />
        <MetricCard title="Total orders" value={formatNumber(data.summary.totalOrders)} detail={`${formatNumber(data.summary.netOrders)} net orders`} icon={ShoppingBag} tone="blue" />
        <MetricCard title="Average order value" value={formatCurrency(data.summary.averageOrderValue)} detail="Revenue divided by net orders" icon={TrendingUp} tone="green" />
        <MetricCard title="Regions served" value={formatNumber(data.regionRevenue.length)} detail="Revenue grouped by demo customer region" icon={MapPinned} tone="amber" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
        <ChartCard title="Monthly revenue" subtitle="Net revenue grouped by month">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={compactCurrency} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Line type="monotone" dataKey="revenue" stroke="#0f766e" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Revenue by region" subtitle="Regional contribution">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.regionRevenue} layout="vertical" margin={{ left: 18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tickFormatter={compactCurrency} />
                <YAxis dataKey="region" type="category" />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="revenue" fill="#2563eb" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Daily sales" subtitle="Last 30 order dates in the demo data">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" minTickGap={18} />
                <YAxis tickFormatter={compactCurrency} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="revenue" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Channel revenue" subtitle="Sales attributed by traffic source">
          <div className="space-y-3">
            {data.channelRevenue.map((channel) => (
              <div key={channel.channel} className="rounded-lg border border-line p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-ink">{channel.channel}</p>
                  <p className="text-sm font-semibold text-ink">{formatCurrency(channel.revenue)}</p>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-amber"
                    style={{ width: `${Math.min((channel.revenue / data.channelRevenue[0].revenue) * 100, 100)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted">{formatNumber(channel.orders)} orders</p>
              </div>
            ))}
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {data.insights.map((insight) => (
          <InsightCard key={insight.title} insight={insight} />
        ))}
      </section>
    </div>
  );
}
