const { all, get } = require("../database/db");
const {
  calculateCartAbandonment,
  calculateConversionRate,
  calculateDropOff,
} = require("../utils/conversionCalculator");
const { buildInsight } = require("../utils/insightGenerator");

function buildStages(row) {
  const stageValues = [
    { name: "Visitors", value: row.visitors },
    { name: "Product Views", value: row.product_views },
    { name: "Add to Cart", value: row.add_to_cart },
    { name: "Checkout Started", value: row.checkout_started },
    { name: "Purchases", value: row.purchases },
  ];

  return stageValues.map((stage, index) => ({
    ...stage,
    dropOffFromPrevious: index === 0 ? 0 : calculateDropOff(stageValues[index - 1].value, stage.value),
  }));
}

async function getFunnelAnalytics(req, res) {
  try {
    const latest = await get("SELECT * FROM funnel_metrics ORDER BY period DESC LIMIT 1");
    const monthlyFunnel = await all(`
      SELECT
        period,
        visitors,
        product_views AS productViews,
        add_to_cart AS addToCart,
        checkout_started AS checkoutStarted,
        purchases
      FROM funnel_metrics
      ORDER BY period
    `);

    const stages = buildStages(latest);
    const conversionRate = calculateConversionRate(latest.purchases, latest.visitors);
    const cartAbandonment = calculateCartAbandonment(latest.add_to_cart, latest.purchases);
    const largestDrop = [...stages].sort((a, b) => b.dropOffFromPrevious - a.dropOffFromPrevious)[0];

    return res.json({
      summary: {
        period: latest.period,
        conversionRate,
        cartAbandonment,
        visitors: latest.visitors,
        purchases: latest.purchases,
      },
      stages,
      monthlyFunnel: monthlyFunnel.map((row) => ({
        ...row,
        conversionRate: calculateConversionRate(row.purchases, row.visitors),
        cartAbandonment: calculateCartAbandonment(row.addToCart, row.purchases),
      })),
      insights: [
        buildInsight("warning", "Largest funnel drop", `${largestDrop.name} shows the largest prior-stage drop-off at ${largestDrop.dropOffFromPrevious}%.`),
        buildInsight("neutral", "Cart recovery opportunity", `Cart abandonment is ${cartAbandonment}% for ${latest.period}.`),
        buildInsight("positive", "Purchase conversion", `End-to-end conversion is ${conversionRate}% for the latest demo month.`),
      ],
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load funnel analytics", error: error.message });
  }
}

module.exports = {
  getFunnelAnalytics,
};
