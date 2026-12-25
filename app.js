const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.end("Testing my new branch!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
