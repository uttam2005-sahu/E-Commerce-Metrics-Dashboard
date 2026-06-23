import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Repeat2, UserPlus, Users, WalletCards } from "lucide-react";
import { customerApi } from "../api/api";
import ChartCard from "../components/ChartCard";
import CustomerSegmentCard from "../components/CustomerSegmentCard";
import InsightCard from "../components/InsightCard";
import LoadingSpinner from "../components/LoadingSpinner";
import MetricCard from "../components/MetricCard";
import { compactCurrency, formatCurrency, formatNumber, formatPercent } from "../utils/formatters";

const colors = ["#0f766e", "#2563eb", "#d97706", "#e11d48", "#16a34a"];

export default function CustomerAnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    customerApi.analytics().then((response) => setData(response.data));
  }, []);

  if (!data) {
    return <LoadingSpinner label="Loading customer analytics" />;
  }

  const customerMix = [
    { name: "New", value: data.summary.newCustomers },
    { name: "Returning", value: data.summary.returningCustomers },
  ];

  return (
    <div className="page-shell space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal">Customer analytics</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">Customer segments and retention signals</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Understand new versus returning customers, lifetime value, segment value, and customer revenue by region.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Customers" value={formatNumber(data.summary.totalCustomers)} detail="Seeded demo customers" icon={Users} tone="teal" />
        <MetricCard title="Returning rate" value={formatPercent(data.summary.returningRate)} detail={`${formatNumber(data.summary.returningCustomers)} returning customers`} icon={Repeat2} tone="green" />
        <MetricCard title="New customers" value={formatNumber(data.summary.newCustomers)} detail="Recent demo signups" icon={UserPlus} tone="blue" />
        <MetricCard title="Average CLV" value={formatCurrency(data.summary.averageLifetimeValue)} detail="Average demo customer spend" icon={WalletCards} tone="amber" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <ChartCard title="New vs returning" subtitle="Customer base split">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={customerMix} dataKey="value" nameKey="name" innerRadius={58} outerRadius={98} paddingAngle={3}>
                  {customerMix.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Revenue by region" subtitle="Customer lifetime spend grouped by region">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.regionRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="region" />
                <YAxis tickFormatter={compactCurrency} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Customer segments</h2>
          <span className="text-sm text-muted">Revenue and average spend</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {data.segments.map((segment) => (
            <CustomerSegmentCard key={segment.segment} segment={segment} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <ChartCard title="Signup trend" subtitle="Demo customer acquisition over time">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.signupTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="signups" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Top customers" subtitle="Highest demo lifetime spend">
          <div className="space-y-3">
            {data.topCustomers.map((customer) => (
              <div key={customer.name} className="flex items-center justify-between gap-4 rounded-lg border border-line p-3">
                <div>
                  <p className="text-sm font-semibold text-ink">{customer.name}</p>
                  <p className="text-xs text-muted">{customer.segment} · {customer.region}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-ink">{formatCurrency(customer.totalSpent)}</p>
                  <p className="text-xs text-muted">{formatNumber(customer.ordersCount)} orders</p>
                </div>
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
