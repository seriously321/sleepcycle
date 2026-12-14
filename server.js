const express = require("express");
const webpush = require("web-push");

const app = express();
app.use(express.json());

webpush.setVapidDetails(
  process.env.VAPID_SUBJECT,
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

app.get("/", (req, res) => {
  res.send("SleepCycle server is running!");
});

app.get("/vapid-public-key", (req, res) => {
  res.json({
    publicKey: process.env.VAPID_PUBLIC_KEY
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("SleepCycle server started");
});
