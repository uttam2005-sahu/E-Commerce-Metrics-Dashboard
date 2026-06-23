const { all, get } = require("../database/db");

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await get(
      "SELECT id, name, email, role FROM users WHERE email = ? AND password = ?",
      [email, password]
    );

    if (!user) {
      return res.status(401).json({ message: "Invalid demo credentials." });
    }

    return res.json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: "Login failed", error: error.message });
  }
}

async function getDemoUsers(req, res) {
  try {
    const users = await all("SELECT id, name, email, role FROM users ORDER BY id");
    return res.json({ users, passwordHint: "demo123" });
  } catch (error) {
    return res.status(500).json({ message: "Unable to load demo users", error: error.message });
  }
}

module.exports = {
  login,
  getDemoUsers,
};
