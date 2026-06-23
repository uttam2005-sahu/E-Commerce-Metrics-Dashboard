const { all, get } = require("../database/db");
const { calculateReturningCustomerRate } = require("../utils/retentionCalculator");
const { buildInsight } = require("../utils/insightGenerator");

function round(value) {
  return Number(Number(value || 0).toFixed(2));
}

async function getCustomerAnalytics(req, res) {
  try {
    const summary = await get(`
      SELECT
        COUNT(*) AS totalCustomers,
        SUM(CASE WHEN is_returning = 1 THEN 1 ELSE 0 END) AS returningCustomers,
        SUM(CASE WHEN is_returning = 0 THEN 1 ELSE 0 END) AS newCustomers,
        ROUND(AVG(total_spent), 2) AS averageLifetimeValue,
        ROUND(SUM(total_spent), 2) AS customerRevenue
      FROM customers
    `);

    const segments = await all(`
      SELECT
        segment,
        COUNT(*) AS customers,
        ROUND(SUM(total_spent), 2) AS revenue,
        ROUND(AVG(total_spent), 2) AS avgSpend
      FROM customers
      GROUP BY segment
      ORDER BY revenue DESC
    `);

    const regionRevenue = await all(`
      SELECT
        region,
        COUNT(*) AS customers,
        ROUND(SUM(total_spent), 2) AS revenue
      FROM customers
      GROUP BY region
      ORDER BY revenue DESC
    `);

    const signupTrend = await all(`
      SELECT
        strftime('%Y-%m', signup_date) AS month,
        COUNT(*) AS signups
      FROM customers
      GROUP BY month
      ORDER BY month
    `);

    const topCustomers = await all(`
      SELECT name, region, segment, total_spent AS totalSpent, orders_count AS ordersCount
      FROM customers
      ORDER BY total_spent DESC
      LIMIT 6
    `);

    const returningRate = calculateReturningCustomerRate(summary.returningCustomers, summary.totalCustomers);
    const topSegment = segments[0];

    return res.json({
      summary: {
        totalCustomers: Number(summary.totalCustomers || 0),
        returningCustomers: Number(summary.returningCustomers || 0),
        newCustomers: Number(summary.newCustomers || 0),
        returningRate,
        averageLifetimeValue: round(summary.averageLifetimeValue),
        customerRevenue: round(summary.customerRevenue),
      },
      segments,
      regionRevenue,
      signupTrend,
      topCustomers,
      insights: [
        buildInsight("positive", "Returning customer base", `${returningRate}% of demo customers are returning shoppers.`),
        buildInsight("neutral", "Highest value segment", topSegment ? `${topSegment.segment} contributes the most customer revenue.` : "Segment data is loading."),
        buildInsight("neutral", "Regional demand", regionRevenue[0] ? `${regionRevenue[0].region} has the highest customer revenue.` : "Regional customer data is loading."),
      ],
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load customer analytics", error: error.message });
  }
}

module.exports = {
  getCustomerAnalytics,
};
