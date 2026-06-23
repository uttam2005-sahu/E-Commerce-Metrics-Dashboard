import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import { orderApi } from "../api/api";
import ChartCard from "../components/ChartCard";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";
import MetricCard from "../components/MetricCard";
import OrderStatusBadge from "../components/OrderStatusBadge";
import { formatCurrency, formatNumber } from "../utils/formatters";

const statuses = ["All", "Delivered", "Shipped", "Processing", "Cancelled", "Refunded"];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    orderApi
      .list({ status, q: query })
      .then((response) => setOrders(response.data.orders))
      .finally(() => setLoading(false));
  }, [status, query]);

  const totals = useMemo(() => {
    return orders.reduce(
      (acc, order) => {
        acc.amount += Number(order.amount || 0);
        acc.refunds += order.status === "Refunded" ? 1 : 0;
        return acc;
      },
      { amount: 0, refunds: 0 }
    );
  }, [orders]);

  return (
    <div className="page-shell space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal">Orders</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">Mock order operations table</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Inspect order status, amount, customer, product, region, traffic channel, and refund state.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <MetricCard title="Visible orders" value={formatNumber(orders.length)} detail="Based on current filters" icon={ShoppingBag} tone="blue" />
        <MetricCard title="Visible amount" value={formatCurrency(totals.amount)} detail="Gross table amount" icon={ShoppingBag} tone="teal" />
        <MetricCard title="Refunded visible" value={formatNumber(totals.refunds)} detail="Filtered refund count" icon={ShoppingBag} tone="rose" />
      </section>

      <ChartCard title="Orders table" subtitle="Search order number, customer, or product">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search orders"
              className="w-full rounded-lg border border-line bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {statuses.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStatus(item)}
                className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold ${
                  status === item ? "bg-teal text-white" : "border border-line bg-white text-muted hover:text-ink"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading orders" />
        ) : orders.length === 0 ? (
          <EmptyState title="No orders match this filter" message="Try another status or search term." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1080px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase text-muted">
                  <th className="py-3">Order</th>
                  <th className="py-3">Date</th>
                  <th className="py-3">Customer</th>
                  <th className="py-3">Product</th>
                  <th className="py-3">Category</th>
                  <th className="py-3">Region</th>
                  <th className="py-3">Channel</th>
                  <th className="py-3">Amount</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-line last:border-0">
                    <td className="py-3 font-semibold text-ink">{order.orderNumber}</td>
                    <td className="py-3 text-muted">{order.orderDate}</td>
                    <td className="py-3">
                      <p className="font-medium text-ink">{order.customerName}</p>
                      <p className="text-xs text-muted">{order.customerEmail}</p>
                    </td>
                    <td className="py-3 text-muted">{order.productName}</td>
                    <td className="py-3 text-muted">{order.category}</td>
                    <td className="py-3 text-muted">{order.region}</td>
                    <td className="py-3 text-muted">{order.channel}</td>
                    <td className="py-3 font-semibold text-ink">{formatCurrency(order.amount)}</td>
                    <td className="py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ChartCard>
    </div>
  );
}
