const { all } = require("../database/db");

async function getOrders(req, res) {
  try {
    const { status, q } = req.query;
    const filters = [];
    const params = [];

    if (status && status !== "All") {
      filters.push("o.status = ?");
      params.push(status);
    }

    if (q) {
      filters.push("(o.order_number LIKE ? OR c.name LIKE ? OR p.name LIKE ?)");
      params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }

    const whereClause = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
    const orders = await all(
      `
      SELECT
        o.id,
        o.order_number AS orderNumber,
        o.order_date AS orderDate,
        o.quantity,
        o.amount,
        o.status,
        o.region,
        o.channel,
        o.is_refunded AS isRefunded,
        c.name AS customerName,
        c.email AS customerEmail,
        p.name AS productName,
        p.category AS category
      FROM orders o
      JOIN customers c ON c.id = o.customer_id
      JOIN products p ON p.id = o.product_id
      ${whereClause}
      ORDER BY o.order_date DESC, o.id DESC
      `,
      params
    );

    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load orders", error: error.message });
  }
}

module.exports = {
  getOrders,
};
