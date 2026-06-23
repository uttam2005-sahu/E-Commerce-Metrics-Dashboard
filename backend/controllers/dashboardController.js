const { all, get } = require("../database/db");
const { calculateAov } = require("../utils/aovCalculator");
const { calculateConversionRate, calculateCartAbandonment } = require("../utils/conversionCalculator");
const { calculateRefundRate } = require("../utils/refundCalculator");
const { calculateReturningCustomerRate } = require("../utils/retentionCalculator");
const { generateDashboardInsights } = require("../utils/insightGenerator");

function asNumber(value) {
  return Number(Number(value || 0).toFixed(2));
}

async function getDashboardOverview(req, res) {
  try {
    const summary = await get(`
      SELECT
        COUNT(*) AS totalOrders,
        SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END) AS revenue,
        SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN 1 ELSE 0 END) AS netOrders,
        SUM(CASE WHEN status = 'Refunded' THEN 1 ELSE 0 END) AS refundedOrders
      FROM orders
    `);

    const funnel = await get(`
      SELECT
        SUM(visitors) AS visitors,
        SUM(add_to_cart) AS addToCart,
        SUM(purchases) AS purchases
      FROM funnel_metrics
    `);

    const customerSummary = await get(`
      SELECT
        COUNT(*) AS totalCustomers,
        SUM(CASE WHEN is_returning = 1 THEN 1 ELSE 0 END) AS returningCustomers
      FROM customers
    `);

    const statusBreakdown = await all(`
      SELECT status AS name, COUNT(*) AS value
      FROM orders
      GROUP BY status
      ORDER BY value DESC
    `);

    const revenueTrend = await all(`
      SELECT
        strftime('%Y-%m', order_date) AS month,
        ROUND(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 2) AS revenue,
        COUNT(*) AS orders
      FROM orders
      GROUP BY month
      ORDER BY month
    `);

    const topProducts = await all(`
      SELECT
        p.name,
        p.category,
        SUM(o.quantity) AS units,
        ROUND(SUM(CASE WHEN o.status NOT IN ('Cancelled', 'Refunded') THEN o.amount ELSE 0 END), 2) AS revenue
      FROM orders o
      JOIN products p ON p.id = o.product_id
      GROUP BY p.id
      ORDER BY revenue DESC
      LIMIT 5
    `);

    const categoryRevenue = await all(`
      SELECT
        p.category,
        ROUND(SUM(CASE WHEN o.status NOT IN ('Cancelled', 'Refunded') THEN o.amount ELSE 0 END), 2) AS revenue,
        SUM(o.quantity) AS units
      FROM orders o
      JOIN products p ON p.id = o.product_id
      GROUP BY p.category
      ORDER BY revenue DESC
    `);

    const conversionRate = calculateConversionRate(funnel.purchases, funnel.visitors);
    const cartAbandonment = calculateCartAbandonment(funnel.addToCart, funnel.purchases);
    const revenue = asNumber(summary.revenue);
    const netOrders = Number(summary.netOrders || 0);
    const totalOrders = Number(summary.totalOrders || 0);
    const refundedOrders = Number(summary.refundedOrders || 0);
    const refundRate = calculateRefundRate(refundedOrders, totalOrders);
    const returningRate = calculateReturningCustomerRate(
      customerSummary.returningCustomers,
      customerSummary.totalCustomers
    );

    const metrics = {
      revenue,
      totalOrders,
      netOrders,
      averageOrderValue: calculateAov(revenue, netOrders),
      conversionRate,
      refundRate,
      cartAbandonment,
      totalCustomers: Number(customerSummary.totalCustomers || 0),
      returningRate,
    };

    return res.json({
      metrics,
      revenueTrend,
      topProducts,
      categoryRevenue,
      statusBreakdown,
      insights: generateDashboardInsights({
        conversionRate,
        cartAbandonment,
        refundRate,
        topCategory: categoryRevenue[0],
        returningRate,
      }),
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load dashboard overview", error: error.message });
  }
}

module.exports = {
  getDashboardOverview,
};
