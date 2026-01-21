const express = require("express");
const fs = require("fs");
const router = express.Router();

/* 1️⃣ All Orders with Count */
router.get("/allorders", (req, res) => {
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  let count = 0;

  data.orders.forEach(() => count++);

  res.json({ count, orders: data.orders });
});

/* 2️⃣ Cancelled Orders */
router.get("/cancelled-orders", (req, res) => {
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  const cancelled = data.orders.filter(o => o.status === "cancelled");
  res.json({ count: cancelled.length, orders: cancelled });
});

/* 3️⃣ Shipped Orders */
router.get("/shipped", (req, res) => {
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  const shipped = data.orders.filter(o => o.status === "shipped");
  res.json({ count: shipped.length, orders: shipped });
});

/* 4️⃣ Total Revenue by Product */
router.get("/total-revenue/:productId", (req, res) => {
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  const product = data.products.find(p => p.id == req.params.productId);

  const revenue = data.orders
    .filter(o => o.productId == product.id && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.quantity * product.price, 0);

  res.json({ productId: product.id, totalRevenue: revenue });
});

/* 5️⃣ Overall Revenue */
router.get("/alltotalrevenue", (req, res) => {
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));

  const revenue = data.orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => {
      const product = data.products.find(p => p.id === o.productId);
      return sum + o.quantity * product.price;
    }, 0);

  res.json({ totalRevenue: revenue });
});

module.exports = router;
