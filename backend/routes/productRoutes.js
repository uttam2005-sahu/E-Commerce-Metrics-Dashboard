const express = require("express");
const { getProductAnalytics } = require("../controllers/productController");

const router = express.Router();

router.get("/analytics", getProductAnalytics);

module.exports = router;
