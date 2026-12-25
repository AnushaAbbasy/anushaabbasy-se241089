const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.end("Hello! This is Anusha's DevOps Assignment.");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
