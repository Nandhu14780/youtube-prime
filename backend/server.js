const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let payments = [];

// ✅ Save user
app.post("/login", (req, res) => {
  const { name } = req.body;
  users.push({ name });
  res.json({ message: "User saved" });
});

// ✅ Save payment
app.post("/payment", (req, res) => {
  const { paymentId } = req.body;
  payments.push({ paymentId });
  res.json({ message: "Payment saved" });
});

// ✅ Get all data
app.get("/data", (req, res) => {
  res.json({ users, payments });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});