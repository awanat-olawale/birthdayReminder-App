require("dotenv").config();
const express = require("express");
const path = require("path");
const cron = require("node-cron");
const connectDB = require("./config/db");
const User = require("./models/User");
const sendEmail = require("./utils/sendEmail");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Connect Database
connectDB();

// Routes
app.use("/", userRoutes);

// 🎯 Extracted birthday check into a function
const runBirthdayCheck = async () => {
  const today = new Date();
  const mm = today.getMonth() + 1;
  const dd = today.getDate();

  const users = await User.find();
  users.forEach(user => {
    const dob = new Date(user.dob);
    if (dob.getDate() === dd && dob.getMonth() + 1 === mm) {
      sendEmail(user.email, user.username);
    }
  });

  console.log("Birthday emails successfully sent!");
};

//Run immediately for testing
runBirthdayCheck();

//Schedule cron job for 7AM daily
cron.schedule("0 7 * * *", runBirthdayCheck);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
