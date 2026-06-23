const express = require("express");
const { getDemoUsers, login } = require("../controllers/authController");

const router = express.Router();

router.post("/login", login);
router.get("/demo-users", getDemoUsers);

module.exports = router;
