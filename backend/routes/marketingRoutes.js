const express = require("express");
const { getMarketingAnalytics } = require("../controllers/marketingController");

const router = express.Router();

router.get("/analytics", getMarketingAnalytics);

module.exports = router;
