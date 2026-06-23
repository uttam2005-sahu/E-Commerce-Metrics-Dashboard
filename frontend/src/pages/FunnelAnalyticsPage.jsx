import { useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BadgePercent, MousePointerClick, Route, ShoppingCart } from "lucide-react";
import { funnelApi } from "../api/api";
import ChartCard from "../components/ChartCard";
import FunnelChart from "../components/FunnelChart";
import InsightCard from "../components/InsightCard";
import LoadingSpinner from "../components/LoadingSpinner";
import MetricCard from "../components/MetricCard";
import { formatNumber, formatPercent } from "../utils/formatters";

export default function FunnelAnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    funnelApi.analytics().then((response) => setData(response.data));
  }, []);

  if (!data) {
    return <LoadingSpinner label="Loading funnel analytics" />;
  }

  return (
    <div className="page-shell space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal">Funnel analytics</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">Visitor to purchase funnel</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Follow users from visits to product views, cart additions, checkout starts, and completed purchases.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Latest period" value={data.summary.period} detail="Most recent demo funnel month" icon={Route} tone="teal" />
        <MetricCard title="Visitors" value={formatNumber(data.summary.visitors)} detail="Top-of-funnel audience" icon={MousePointerClick} tone="blue" />
        <MetricCard title="Purchases" value={formatNumber(data.summary.purchases)} detail={`${formatPercent(data.summary.conversionRate)} conversion`} icon={BadgePercent} tone="green" />
        <MetricCard title="Cart abandonment" value={formatPercent(data.summary.cartAbandonment)} detail="Added to cart but did not purchase" icon={ShoppingCart} tone="amber" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <ChartCard title="Latest funnel" subtitle="Stage volume and drop-off">
          <FunnelChart stages={data.stages} />
        </ChartCard>

        <ChartCard title="Conversion trend" subtitle="Monthly visitor to purchase rate">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyFunnel}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="period" />
                <YAxis tickFormatter={(value) => `${value}%`} />
                <Tooltip formatter={(value) => formatPercent(value)} />
                <Line type="monotone" dataKey="conversionRate" stroke="#0f766e" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Funnel stage trend" subtitle="Monthly stage volumes">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyFunnel}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="productViews" stroke="#2563eb" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="addToCart" stroke="#d97706" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="checkoutStarted" stroke="#e11d48" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="purchases" stroke="#16a34a" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Stage drop-off table" subtitle="Where users leave the journey">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase text-muted">
                  <th className="py-3">Stage</th>
                  <th className="py-3">Users</th>
                  <th className="py-3">Drop-off from previous</th>
                </tr>
              </thead>
              <tbody>
                {data.stages.map((stage) => (
                  <tr key={stage.name} className="border-b border-line last:border-0">
                    <td className="py-3 font-semibold text-ink">{stage.name}</td>
                    <td className="py-3 text-muted">{formatNumber(stage.value)}</td>
                    <td className="py-3 text-muted">{formatPercent(stage.dropOffFromPrevious)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
