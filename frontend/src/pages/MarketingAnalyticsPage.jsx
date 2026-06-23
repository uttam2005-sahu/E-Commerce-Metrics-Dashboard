import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BadgePercent, CircleDollarSign, Megaphone, Target } from "lucide-react";
import { marketingApi } from "../api/api";
import ChartCard from "../components/ChartCard";
import InsightCard from "../components/InsightCard";
import LoadingSpinner from "../components/LoadingSpinner";
import MetricCard from "../components/MetricCard";
import { compactCurrency, formatCurrency, formatNumber, formatPercent } from "../utils/formatters";

export default function MarketingAnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    marketingApi.analytics().then((response) => setData(response.data));
  }, []);

  if (!data) {
    return <LoadingSpinner label="Loading marketing analytics" />;
  }

  return (
    <div className="page-shell space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal">Marketing analytics</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">Traffic source and campaign performance</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Compare marketing channels by visitors, orders, revenue, spend, ROAS, AOV, and conversion rate.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Attributed revenue" value={formatCurrency(data.summary.revenue)} detail={`${formatNumber(data.summary.orders)} orders`} icon={CircleDollarSign} tone="teal" />
        <MetricCard title="Visitors" value={formatNumber(data.summary.visitors)} detail="All channel traffic" icon={Megaphone} tone="blue" />
        <MetricCard title="Conversion" value={formatPercent(data.summary.conversionRate)} detail="Orders divided by visitors" icon={BadgePercent} tone="green" />
        <MetricCard title="Blended ROAS" value={data.summary.roas ? `${data.summary.roas}x` : "N/A"} detail={formatCurrency(data.summary.spend)} icon={Target} tone="amber" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <ChartCard title="Revenue by channel" subtitle="Attributed revenue in demo data">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.channels}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="channel" minTickGap={18} />
                <YAxis tickFormatter={compactCurrency} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Channel efficiency" subtitle="Conversion and return on ad spend">
          <div className="space-y-3">
            {data.channels.map((channel) => (
              <div key={channel.channel} className="rounded-lg border border-line p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">{channel.channel}</p>
                    <p className="text-xs text-muted">{channel.campaign}</p>
                  </div>
                  <p className="text-sm font-semibold text-ink">{channel.roas ? `${channel.roas}x` : "Organic"}</p>
                </div>
                <p className="mt-2 text-xs text-muted">
                  {formatPercent(channel.conversionRate)} conversion · {formatCurrency(channel.averageOrderValue)} AOV
                </p>
              </div>
            ))}
          </div>
        </ChartCard>
      </section>

      <ChartCard title="Campaign performance table" subtitle="Mock marketing data used for channel comparison">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase text-muted">
                <th className="py-3">Channel</th>
                <th className="py-3">Campaign</th>
                <th className="py-3">Visitors</th>
                <th className="py-3">Orders</th>
                <th className="py-3">Revenue</th>
                <th className="py-3">Spend</th>
                <th className="py-3">ROAS</th>
                <th className="py-3">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {data.channels.map((channel) => (
                <tr key={channel.channel} className="border-b border-line last:border-0">
                  <td className="py-3 font-semibold text-ink">{channel.channel}</td>
                  <td className="py-3 text-muted">{channel.campaign}</td>
                  <td className="py-3 text-muted">{formatNumber(channel.visitors)}</td>
                  <td className="py-3 text-muted">{formatNumber(channel.orders)}</td>
                  <td className="py-3 text-muted">{formatCurrency(channel.revenue)}</td>
                  <td className="py-3 text-muted">{formatCurrency(channel.spend)}</td>
                  <td className="py-3 text-muted">{channel.roas ? `${channel.roas}x` : "N/A"}</td>
                  <td className="py-3 text-muted">{formatPercent(channel.conversionRate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <section className="grid gap-4 lg:grid-cols-3">
        {data.insights.map((insight) => (
          <InsightCard key={insight.title} insight={insight} />
        ))}
      </section>
    </div>
  );
}
