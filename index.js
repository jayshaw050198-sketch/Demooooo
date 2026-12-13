const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "https://vercel.app"],
    credentials: true,
  })
);

// Test route so visiting the backend URL in a browser shows a message instead of "Cannot GET /"
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.post("/login", (req, res) => {
  const { Username } = req.body;
  console.log(Username);

  if (Username === "JayKumar") {
    return res.json({ Message: "Done" });
  } else {
    return res.status(401).json({ Message: "Invalid Username" });
  }
});

// Keep app.listen for local development, export app for Vercel
if (process.env.NODE_ENV !== "production") {
  app.listen(8000, () => console.log("Server running on port 8000"));
}

module.exports = app;
