const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Render form
router.get("/", async (req, res) => {
  const users = await User.find();
  res.render("index", { users });
});

// Handle form submission
router.post("/register", async (req, res) => {
  const { username, email, dob } = req.body;
  const user = new User({ username, email, dob });
  await user.save();
  res.redirect("/");
});

module.exports = router;
