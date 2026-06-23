import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Boxes, Layers, PackageX, Warehouse } from "lucide-react";
import { productApi } from "../api/api";
import ChartCard from "../components/ChartCard";
import InsightCard from "../components/InsightCard";
import LoadingSpinner from "../components/LoadingSpinner";
import MetricCard from "../components/MetricCard";
import ProductCard from "../components/ProductCard";
import StatusBadge from "../components/StatusBadge";
import { formatCurrency, formatNumber, formatPercent } from "../utils/formatters";

export default function ProductAnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    productApi.analytics().then((response) => setData(response.data));
  }, []);

  if (!data) {
    return <LoadingSpinner label="Loading product analytics" />;
  }

  return (
    <div className="page-shell space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal">Product analytics</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">Product and category performance</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Compare product revenue, category conversion, low-performing products, and stock indicators.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Products" value={formatNumber(data.summary.totalProducts)} detail="Active mock catalog items" icon={Boxes} tone="blue" />
        <MetricCard title="Categories" value={formatNumber(data.summary.categories)} detail={data.summary.topCategory} icon={Layers} tone="teal" />
        <MetricCard title="Low stock items" value={formatNumber(data.summary.lowStockCount)} detail="Stock at or below watch threshold" icon={Warehouse} tone="amber" />
        <MetricCard title="Optimization queue" value={formatNumber(data.lowPerformingProducts.length)} detail="Lowest PDP conversion products" icon={PackageX} tone="rose" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <ChartCard title="Category conversion" subtitle="Purchase rate from product page views">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.categoryPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="category" />
                <YAxis tickFormatter={(value) => `${value}%`} />
                <Tooltip formatter={(value) => formatPercent(value)} />
                <Bar dataKey="conversionRate" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Low-performing products" subtitle="Candidates for PDP content and pricing tests">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase text-muted">
                  <th className="py-3">Product</th>
                  <th className="py-3">Category</th>
                  <th className="py-3">Conversion</th>
                  <th className="py-3">Stock</th>
                </tr>
              </thead>
              <tbody>
                {data.lowPerformingProducts.map((product) => (
                  <tr key={product.id} className="border-b border-line last:border-0">
                    <td className="py-3 font-semibold text-ink">{product.name}</td>
                    <td className="py-3 text-muted">{product.category}</td>
                    <td className="py-3 text-muted">{formatPercent(product.conversionRate)}</td>
                    <td className="py-3">
                      <StatusBadge status={product.stockStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Top products</h2>
          <span className="text-sm text-muted">Revenue and unit movement</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.topProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {data.insights.map((insight) => (
          <InsightCard key={insight.title} insight={insight} />
        ))}
      </section>
    </div>
  );
}
