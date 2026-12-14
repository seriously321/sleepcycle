const express = require("express");
const webpush = require("web-push");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("SleepCycle server is running!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("SleepCycle server started");
});
