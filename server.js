const express = require("express");
const app = express();

const PORT = 4000;

app.get("/", (req, res, next) => {
  res.send("Thank you.");
});

app.listen(PORT, () => {
  console.log("I am listening on port 4000");
});
