const { all, get } = require("../database/db");
const { calculateConversionRate, calculateCartAbandonment } = require("../utils/conversionCalculator");
const { calculateRefundRate } = require("../utils/refundCalculator");

async function getExecutiveInsights(req, res) {
  try {
    const sales = await get(`
      SELECT
        ROUND(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 2) AS revenue,
        COUNT(*) AS totalOrders,
        SUM(CASE WHEN status = 'Refunded' THEN 1 ELSE 0 END) AS refundedOrders
      FROM orders
    `);

    const latestFunnel = await get("SELECT * FROM funnel_metrics ORDER BY period DESC LIMIT 1");
    const topProducts = await all(`
      SELECT p.name, p.category, ROUND(SUM(o.amount), 2) AS revenue
      FROM orders o
      JOIN products p ON p.id = o.product_id
      WHERE o.status NOT IN ('Cancelled', 'Refunded')
      GROUP BY p.id
      ORDER BY revenue DESC
      LIMIT 3
    `);

    const recommendations = [
      {
        area: "Conversion",
        priority: "High",
        action: "Reduce checkout friction and improve cart recovery messaging.",
        metric: `${calculateCartAbandonment(latestFunnel.add_to_cart, latestFunnel.purchases)}% cart abandonment`,
      },
      {
        area: "Product",
        priority: "Medium",
        action: "Increase visibility of top-performing products in campaigns and landing pages.",
        metric: topProducts[0] ? `${topProducts[0].name} leads revenue` : "Top product unavailable",
      },
      {
        area: "Operations",
        priority: "Medium",
        action: "Track refunded orders by category to identify quality or expectation gaps.",
        metric: `${calculateRefundRate(sales.refundedOrders, sales.totalOrders)}% refund rate`,
      },
    ];

    return res.json({
      executiveSummary: {
        revenue: sales.revenue,
        totalOrders: sales.totalOrders,
        conversionRate: calculateConversionRate(latestFunnel.purchases, latestFunnel.visitors),
        cartAbandonment: calculateCartAbandonment(latestFunnel.add_to_cart, latestFunnel.purchases),
      },
      topProducts,
      recommendations,
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load executive insights", error: error.message });
  }
}

module.exports = {
  getExecutiveInsights,
};
