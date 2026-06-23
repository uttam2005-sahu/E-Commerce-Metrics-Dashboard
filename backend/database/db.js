const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const { seedDatabase } = require("./seed");

const dataDir = path.join(__dirname, "..", "data");
const dbPath = path.join(dataDir, "commercepulse.sqlite");

fs.mkdirSync(dataDir, { recursive: true });

const db = new sqlite3.Database(dbPath);

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function handleRun(error) {
      if (error) {
        reject(error);
        return;
      }

      resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(rows);
    });
  });
}

async function createTables() {
  await run("PRAGMA foreign_keys = ON");

  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      region TEXT NOT NULL,
      segment TEXT NOT NULL,
      is_returning INTEGER NOT NULL DEFAULT 0,
      total_spent REAL NOT NULL DEFAULT 0,
      orders_count INTEGER NOT NULL DEFAULT 0,
      signup_date TEXT NOT NULL
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      stock INTEGER NOT NULL,
      views INTEGER NOT NULL DEFAULT 0,
      carts INTEGER NOT NULL DEFAULT 0,
      purchases INTEGER NOT NULL DEFAULT 0
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL UNIQUE,
      customer_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      order_date TEXT NOT NULL,
      amount REAL NOT NULL,
      status TEXT NOT NULL,
      region TEXT NOT NULL,
      channel TEXT NOT NULL,
      is_refunded INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (customer_id) REFERENCES customers(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS funnel_metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      period TEXT NOT NULL,
      visitors INTEGER NOT NULL,
      product_views INTEGER NOT NULL,
      add_to_cart INTEGER NOT NULL,
      checkout_started INTEGER NOT NULL,
      purchases INTEGER NOT NULL
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS marketing_channels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      channel TEXT NOT NULL,
      campaign TEXT NOT NULL,
      visitors INTEGER NOT NULL,
      orders INTEGER NOT NULL,
      revenue REAL NOT NULL,
      spend REAL NOT NULL
    )
  `);
}

async function initDb() {
  await createTables();

  const userCount = await get("SELECT COUNT(*) AS count FROM users");
  if (!userCount || userCount.count === 0) {
    await seedDatabase({ run, get, all });
  }
}

module.exports = {
  db,
  run,
  get,
  all,
  initDb,
};
