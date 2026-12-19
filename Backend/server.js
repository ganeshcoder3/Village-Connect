<<<<<<< HEAD
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/villageConnect")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Models
const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String
});

const Complaint = mongoose.model("Complaint", {
  name: String,
  issue: String,
  status: { type: String, default: "Pending" }
});

const Scheme = mongoose.model("Scheme", {
  title: String,
  description: String
});

// Routes

// Register
app.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send("User Registered");
});

// Login
app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (user) res.send("Login Success");
  else res.send("Invalid Credentials");
});

// Add Complaint
app.post("/complaint", async (req, res) => {
  const complaint = new Complaint(req.body);
  await complaint.save();
  res.send("Complaint Submitted");
});

// Get Complaints
app.get("/complaints", async (req, res) => {
  const data = await Complaint.find();
  res.json(data);
});

// Add Scheme
app.post("/scheme", async (req, res) => {
  const scheme = new Scheme(req.body);
  await scheme.save();
  res.send("Scheme Added");
});

// Get Schemes
app.get("/schemes", async (req, res) => {
  const data = await Scheme.find();
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
=======
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/villageConnect")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Models
const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String
});

const Complaint = mongoose.model("Complaint", {
  name: String,
  issue: String,
  status: { type: String, default: "Pending" }
});

const Scheme = mongoose.model("Scheme", {
  title: String,
  description: String
});

// Routes

// Register
app.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send("User Registered");
});

// Login
app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (user) res.send("Login Success");
  else res.send("Invalid Credentials");
});

// Add Complaint
app.post("/complaint", async (req, res) => {
  const complaint = new Complaint(req.body);
  await complaint.save();
  res.send("Complaint Submitted");
});

// Get Complaints
app.get("/complaints", async (req, res) => {
  const data = await Complaint.find();
  res.json(data);
});

// Add Scheme
app.post("/scheme", async (req, res) => {
  const scheme = new Scheme(req.body);
  await scheme.save();
  res.send("Scheme Added");
});

// Get Schemes
app.get("/schemes", async (req, res) => {
  const data = await Scheme.find();
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
>>>>>>> 5b6f86ee4616ee7fa72d97be5b051696f0818db5
});