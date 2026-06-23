function generateDashboardInsights({ conversionRate, cartAbandonment, refundRate, topCategory, returningRate }) {
  const insights = [];

  if (conversionRate >= 8) {
    insights.push({
      type: "positive",
      title: "Healthy purchase conversion",
      message: `Overall conversion is ${conversionRate}%, which is strong for the current demo store traffic mix.`,
    });
  } else {
    insights.push({
      type: "warning",
      title: "Conversion needs attention",
      message: `Conversion is ${conversionRate}%. Review product pages, checkout friction, and marketing traffic quality.`,
    });
  }

  if (cartAbandonment > 60) {
    insights.push({
      type: "warning",
      title: "High cart abandonment",
      message: `${cartAbandonment}% of carts are not becoming purchases. Test shipping clarity, coupon visibility, and checkout UX.`,
    });
  } else {
    insights.push({
      type: "positive",
      title: "Cart recovery is stable",
      message: `Cart abandonment is ${cartAbandonment}%, leaving room for email and remarketing recovery campaigns.`,
    });
  }

  insights.push({
    type: refundRate > 10 ? "warning" : "positive",
    title: "Refund rate watch",
    message: `Refund rate is ${refundRate}%. Monitor product quality signals and category-specific returns.`,
  });

  if (topCategory) {
    insights.push({
      type: "neutral",
      title: "Category momentum",
      message: `${topCategory.category} is currently the strongest revenue category in the demo data.`,
    });
  }

  insights.push({
    type: returningRate >= 50 ? "positive" : "neutral",
    title: "Customer mix",
    message: `${returningRate}% of customers are returning shoppers, useful for retention and loyalty planning.`,
  });

  return insights;
}

function buildInsight(type, title, message) {
  return {
    type,
    title,
    message,
  };
}

module.exports = {
  generateDashboardInsights,
  buildInsight,
};
