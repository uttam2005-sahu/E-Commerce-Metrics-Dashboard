const { all } = require("../database/db");
const { buildInsight } = require("../utils/insightGenerator");

function conversion(purchases, views) {
  if (!views) {
    return 0;
  }

  return Number(((purchases / views) * 100).toFixed(2));
}

async function getProductAnalytics(req, res) {
  try {
    const productRows = await all(`
      SELECT
        p.*,
        COALESCE(SUM(o.quantity), 0) AS orderedUnits,
        ROUND(COALESCE(SUM(CASE WHEN o.status NOT IN ('Cancelled', 'Refunded') THEN o.amount ELSE 0 END), 0), 2) AS revenue
      FROM products p
      LEFT JOIN orders o ON o.product_id = p.id
      GROUP BY p.id
      ORDER BY revenue DESC
    `);

    const products = productRows.map((product) => ({
      ...product,
      conversionRate: conversion(product.purchases, product.views),
      stockStatus: product.stock <= 25 ? "Low Stock" : product.stock <= 50 ? "Watch" : "Healthy",
    }));

    const categoryPerformance = await all(`
      SELECT
        category,
        COUNT(*) AS productCount,
        SUM(views) AS views,
        SUM(carts) AS carts,
        SUM(purchases) AS purchases,
        ROUND(AVG(price), 2) AS averagePrice
      FROM products
      GROUP BY category
      ORDER BY purchases DESC
    `);

    const enrichedCategories = categoryPerformance.map((category) => ({
      ...category,
      conversionRate: conversion(category.purchases, category.views),
    }));

    const topProducts = products.slice(0, 6);
    const lowPerformingProducts = [...products]
      .sort((a, b) => a.conversionRate - b.conversionRate)
      .slice(0, 5);
    const lowStockProducts = products.filter((product) => product.stock <= 35);
    const topCategory = enrichedCategories[0];

    return res.json({
      summary: {
        totalProducts: products.length,
        categories: enrichedCategories.length,
        lowStockCount: lowStockProducts.length,
        topCategory: topCategory?.category || "N/A",
      },
      products,
      topProducts,
      categoryPerformance: enrichedCategories,
      lowPerformingProducts,
      lowStockProducts,
      insights: [
        buildInsight("positive", "Top category", topCategory ? `${topCategory.category} has the highest purchase volume.` : "Category data is loading."),
        buildInsight("warning", "Low stock watch", `${lowStockProducts.length} products need replenishment planning in the demo stock view.`),
        buildInsight("neutral", "Optimization list", `${lowPerformingProducts[0]?.name || "A product"} has the lowest product-page conversion and is a candidate for PDP testing.`),
      ],
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load product analytics", error: error.message });
  }
}

module.exports = {
  getProductAnalytics,
};
