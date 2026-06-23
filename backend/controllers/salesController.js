const { all, get } = require("../database/db");
const { calculateAov } = require("../utils/aovCalculator");
const { calculateGrowthRate } = require("../utils/revenueCalculator");
const { buildInsight } = require("../utils/insightGenerator");

function round(value) {
  return Number(Number(value || 0).toFixed(2));
}

async function getSalesAnalytics(req, res) {
  try {
    const summary = await get(`
      SELECT
        ROUND(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 2) AS revenue,
        COUNT(*) AS totalOrders,
        SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN 1 ELSE 0 END) AS netOrders,
        ROUND(AVG(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount END), 2) AS averageOrderValue
      FROM orders
    `);

    const monthlyRevenue = await all(`
      SELECT
        strftime('%Y-%m', order_date) AS month,
        ROUND(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 2) AS revenue,
        COUNT(*) AS orders
      FROM orders
      GROUP BY month
      ORDER BY month
    `);

    const dailyRevenue = await all(`
      SELECT
        order_date AS date,
        ROUND(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 2) AS revenue,
        COUNT(*) AS orders
      FROM orders
      GROUP BY order_date
      ORDER BY order_date DESC
      LIMIT 30
    `);

    const regionRevenue = await all(`
      SELECT
        region,
        ROUND(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 2) AS revenue,
        COUNT(*) AS orders
      FROM orders
      GROUP BY region
      ORDER BY revenue DESC
    `);

    const channelRevenue = await all(`
      SELECT
        channel,
        ROUND(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 2) AS revenue,
        COUNT(*) AS orders
      FROM orders
      GROUP BY channel
      ORDER BY revenue DESC
    `);

    const statusBreakdown = await all(`
      SELECT status, COUNT(*) AS orders
      FROM orders
      GROUP BY status
      ORDER BY orders DESC
    `);

    const lastMonth = monthlyRevenue[monthlyRevenue.length - 1];
    const previousMonth = monthlyRevenue[monthlyRevenue.length - 2];
    const growthRate = calculateGrowthRate(lastMonth?.revenue || 0, previousMonth?.revenue || 0);
    const bestRegion = regionRevenue[0];

    return res.json({
      summary: {
        revenue: round(summary.revenue),
        totalOrders: Number(summary.totalOrders || 0),
        netOrders: Number(summary.netOrders || 0),
        averageOrderValue: calculateAov(summary.revenue || 0, summary.netOrders || 0),
        growthRate,
      },
      monthlyRevenue,
      dailyRevenue: dailyRevenue.reverse(),
      regionRevenue,
      channelRevenue,
      statusBreakdown,
      insights: [
        buildInsight("positive", "Revenue momentum", `Latest monthly revenue changed by ${growthRate}% versus the prior month.`),
        buildInsight("neutral", "Regional leader", bestRegion ? `${bestRegion.region} currently leads revenue contribution.` : "Regional data is loading."),
        buildInsight("neutral", "AOV benchmark", `Average order value is ${calculateAov(summary.revenue || 0, summary.netOrders || 0)} in demo currency units.`),
      ],
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load sales analytics", error: error.message });
  }
}

module.exports = {
  getSalesAnalytics,
};
