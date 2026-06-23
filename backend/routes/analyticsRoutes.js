const express = require("express");
const { getExecutiveInsights } = require("../controllers/analyticsController");

const router = express.Router();

router.get("/insights", getExecutiveInsights);

module.exports = router;
