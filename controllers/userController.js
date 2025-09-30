const User = require("../models/User");

exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.render("index", { users });
};

exports.registerUser = async (req, res) => {
  try {
    const { username, email, dob } = req.body;
    await User.create({ username, email, dob });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.send("Error: " + err.message);
  }
};
