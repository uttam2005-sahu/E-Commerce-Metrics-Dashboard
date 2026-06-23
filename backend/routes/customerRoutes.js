const express = require("express");
const { getCustomerAnalytics } = require("../controllers/customerController");

const router = express.Router();

router.get("/analytics", getCustomerAnalytics);

module.exports = router;
