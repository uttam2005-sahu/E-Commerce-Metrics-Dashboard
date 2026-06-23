const express = require("express");
const { getFunnelAnalytics } = require("../controllers/funnelController");

const router = express.Router();

router.get("/analytics", getFunnelAnalytics);

module.exports = router;
