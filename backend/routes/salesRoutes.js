const express = require("express");
const { getSalesAnalytics } = require("../controllers/salesController");

const router = express.Router();

router.get("/analytics", getSalesAnalytics);

module.exports = router;
