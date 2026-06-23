const customers = [
  ["Ananya Rao", "ananya.rao@example.com", "South", "Loyalists", 1, "2025-06-10"],
  ["Rahul Mehta", "rahul.mehta@example.com", "West", "High Value", 1, "2025-07-02"],
  ["Priya Shah", "priya.shah@example.com", "North", "New Shoppers", 0, "2026-01-14"],
  ["Aman Verma", "aman.verma@example.com", "East", "Deal Seekers", 1, "2025-08-19"],
  ["Nisha Kapoor", "nisha.kapoor@example.com", "West", "High Value", 1, "2025-09-08"],
  ["Ishaan Sen", "ishaan.sen@example.com", "South", "New Shoppers", 0, "2026-02-01"],
  ["Meera Iyer", "meera.iyer@example.com", "South", "Loyalists", 1, "2025-05-21"],
  ["Kabir Khan", "kabir.khan@example.com", "North", "Deal Seekers", 0, "2026-03-05"],
  ["Tara Bose", "tara.bose@example.com", "East", "Loyalists", 1, "2025-10-13"],
  ["Dev Malhotra", "dev.malhotra@example.com", "West", "At Risk", 1, "2025-04-12"],
  ["Riya Patel", "riya.patel@example.com", "West", "New Shoppers", 0, "2026-03-20"],
  ["Arjun Nair", "arjun.nair@example.com", "South", "High Value", 1, "2025-11-18"],
  ["Sara Gill", "sara.gill@example.com", "North", "Loyalists", 1, "2025-12-09"],
  ["Neel Das", "neel.das@example.com", "East", "Deal Seekers", 0, "2026-04-01"],
  ["Kavya Menon", "kavya.menon@example.com", "South", "At Risk", 1, "2025-03-30"],
  ["Vihaan Joshi", "vihaan.joshi@example.com", "West", "High Value", 1, "2025-06-28"],
  ["Sana Qureshi", "sana.qureshi@example.com", "North", "New Shoppers", 0, "2026-04-18"],
  ["Mihir Jain", "mihir.jain@example.com", "East", "Loyalists", 1, "2025-09-24"],
];

const products = [
  ["AeroFit Running Shoes", "Footwear", 3499, 68, 8500, 1320, 410],
  ["UrbanCarry Backpack", "Accessories", 2199, 45, 6200, 940, 302],
  ["LumaDesk Lamp", "Home", 1599, 27, 4100, 620, 198],
  ["Breeze Cotton Shirt", "Apparel", 1299, 92, 7300, 1250, 366],
  ["PulseBand Smart Tracker", "Electronics", 4999, 21, 9400, 1710, 455],
  ["CloudRest Pillow", "Home", 999, 110, 3900, 480, 121],
  ["TerraSteel Bottle", "Accessories", 799, 140, 5700, 760, 245],
  ["ModeFlex Denim", "Apparel", 1899, 56, 5200, 710, 188],
  ["NovaPods Earbuds", "Electronics", 2999, 34, 8700, 1410, 390],
  ["Stride Sandals", "Footwear", 1499, 73, 3600, 520, 132],
  ["GlowSkin Serum", "Beauty", 1199, 84, 6900, 890, 265],
  ["DailyEase Tote", "Accessories", 999, 61, 2800, 360, 92],
  ["ChefMate Pan", "Home", 2499, 18, 3300, 510, 144],
  ["SoftKnit Hoodie", "Apparel", 2299, 39, 6100, 840, 233],
];

const funnelRows = [
  ["2025-12", 42000, 30240, 9450, 5120, 2950],
  ["2026-01", 46000, 33680, 10440, 5940, 3312],
  ["2026-02", 51000, 37740, 12240, 6810, 3825],
  ["2026-03", 54800, 41090, 13152, 7234, 4055],
  ["2026-04", 58500, 44460, 14625, 8190, 4622],
  ["2026-05", 61200, 47124, 15912, 9030, 5079],
];

const marketingRows = [
  ["Organic Search", "Always-on SEO", 18200, 1620, 4210000, 540000],
  ["Paid Search", "High Intent Keywords", 12400, 1310, 3895000, 920000],
  ["Social", "Spring Style Stories", 15800, 1115, 2485000, 670000],
  ["Email", "Winback and Offers", 8800, 1040, 3260000, 210000],
  ["Referral", "Member Invite Credits", 5200, 410, 940000, 130000],
  ["Direct", "Brand Demand", 9900, 990, 3015000, 0],
  ["Marketplace Ads", "Category Boost", 7600, 620, 1570000, 480000],
];

function toDateString(date) {
  return date.toISOString().slice(0, 10);
}

async function seedDatabase({ run, get, all }) {
  await run(`
    INSERT INTO users (name, email, password, role) VALUES
      ('Business Analyst Demo', 'analyst@commercepulse.com', 'demo123', 'Business Analyst'),
      ('Product Manager Demo', 'pm@commercepulse.com', 'demo123', 'Product Manager'),
      ('Admin Demo', 'admin@commercepulse.com', 'demo123', 'Admin')
  `);

  for (const customer of customers) {
    await run(
      `INSERT INTO customers
        (name, email, region, segment, is_returning, signup_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      customer
    );
  }

  for (const product of products) {
    await run(
      `INSERT INTO products
        (name, category, price, stock, views, carts, purchases)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      product
    );
  }

  for (const row of funnelRows) {
    await run(
      `INSERT INTO funnel_metrics
        (period, visitors, product_views, add_to_cart, checkout_started, purchases)
       VALUES (?, ?, ?, ?, ?, ?)`,
      row
    );
  }

  for (const row of marketingRows) {
    await run(
      `INSERT INTO marketing_channels
        (channel, campaign, visitors, orders, revenue, spend)
       VALUES (?, ?, ?, ?, ?, ?)`,
      row
    );
  }

  const seededCustomers = await all("SELECT * FROM customers ORDER BY id");
  const seededProducts = await all("SELECT * FROM products ORDER BY id");
  const channels = marketingRows.map((row) => row[0]);
  const baseDate = new Date("2026-05-24T12:00:00.000Z");
  const statuses = ["Delivered", "Delivered", "Delivered", "Shipped", "Processing", "Cancelled", "Refunded"];

  for (let index = 0; index < 108; index += 1) {
    const customer = seededCustomers[index % seededCustomers.length];
    const product = seededProducts[(index * 5) % seededProducts.length];
    const quantity = (index % 3) + 1;
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() - index * 2);
    const status = statuses[(index + Math.floor(index / 9)) % statuses.length];
    const amount = Number((product.price * quantity * (index % 11 === 0 ? 0.9 : 1)).toFixed(2));
    const orderNumber = `CP-${String(20260000 + index + 1)}`;
    const channel = channels[index % channels.length];

    await run(
      `INSERT INTO orders
        (order_number, customer_id, product_id, quantity, order_date, amount, status, region, channel, is_refunded)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        customer.id,
        product.id,
        quantity,
        toDateString(date),
        amount,
        status,
        customer.region,
        channel,
        status === "Refunded" ? 1 : 0,
      ]
    );
  }

  const customerTotals = await all(`
    SELECT
      customer_id,
      COUNT(*) AS orders_count,
      COALESCE(SUM(CASE WHEN status NOT IN ('Cancelled', 'Refunded') THEN amount ELSE 0 END), 0) AS total_spent
    FROM orders
    GROUP BY customer_id
  `);

  for (const total of customerTotals) {
    await run(
      "UPDATE customers SET orders_count = ?, total_spent = ? WHERE id = ?",
      [total.orders_count, total.total_spent, total.customer_id]
    );
  }

  const orderCount = await get("SELECT COUNT(*) AS count FROM orders");
  console.log(`Seeded CommercePulse demo database with ${orderCount.count} mock orders.`);
}

module.exports = {
  seedDatabase,
};
