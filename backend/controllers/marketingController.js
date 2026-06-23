const { all, get } = require("../database/db");
const { calculateAov } = require("../utils/aovCalculator");
const { calculateConversionRate } = require("../utils/conversionCalculator");
const { buildInsight } = require("../utils/insightGenerator");

function enrichChannel(row) {
  const spend = Number(row.spend || 0);
  const revenue = Number(row.revenue || 0);

  return {
    ...row,
    conversionRate: calculateConversionRate(row.orders, row.visitors),
    averageOrderValue: calculateAov(revenue, row.orders),
    roas: spend === 0 ? null : Number((revenue / spend).toFixed(2)),
  };
}

async function getMarketingAnalytics(req, res) {
  try {
    const summary = await get(`
      SELECT
        SUM(visitors) AS visitors,
        SUM(orders) AS orders,
        ROUND(SUM(revenue), 2) AS revenue,
        ROUND(SUM(spend), 2) AS spend
      FROM marketing_channels
    `);

    const rows = await all(`
      SELECT channel, campaign, visitors, orders, revenue, spend
      FROM marketing_channels
      ORDER BY revenue DESC
    `);

    const channels = rows.map(enrichChannel);
    const paidChannels = channels.filter((channel) => channel.roas !== null);
    const bestRoas = [...paidChannels].sort((a, b) => b.roas - a.roas)[0];
    const bestRevenue = channels[0];

    return res.json({
      summary: {
        visitors: Number(summary.visitors || 0),
        orders: Number(summary.orders || 0),
        revenue: Number(summary.revenue || 0),
        spend: Number(summary.spend || 0),
        conversionRate: calculateConversionRate(summary.orders, summary.visitors),
        roas: summary.spend ? Number((summary.revenue / summary.spend).toFixed(2)) : null,
      },
      channels,
      insights: [
        buildInsight("positive", "Revenue leader", bestRevenue ? `${bestRevenue.channel} drives the most attributed revenue.` : "Marketing data is loading."),
        buildInsight("neutral", "Best paid efficiency", bestRoas ? `${bestRoas.channel} has the best paid ROAS at ${bestRoas.roas}.` : "Paid ROAS is unavailable."),
        buildInsight("neutral", "Traffic conversion", `Marketing traffic converts at ${calculateConversionRate(summary.orders, summary.visitors)}% in demo data.`),
      ],
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load marketing analytics", error: error.message });
  }
}

module.exports = {
  getMarketingAnalytics,
};
