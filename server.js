require("dotenv").config({ quiet: true });
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// database link (from .env, or local mongodb if no .env)
const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/udemyDB";
const PORT = process.env.PORT || 3000;

// connect to mongodb
const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

// import the courses router
const courseRouter = require("./routes/courseRouter");

// mount the router at /api/courses
app.use("/api/courses", courseRouter);

// home route
app.get("/", (req, res) => {
  res.send("Course Management API is running");
});

// any other route
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.path} not found` });
});

// connect first, then start the server
databaseConnect().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
