const express = require("express");
const webpush = require("web-push");

const app = express();
app.use(express.json());

const subscriptions = [];

webpush.setVapidDetails(
    process.env.VAPID_SUBJECT,
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
);

// Проверка сервера
app.get("/", (req, res) => {
    res.send("SleepCycle server is running!");
});

// Передача публичного ключа сайту
app.get("/vapid-public-key", (req, res) => {
    res.json({
        publicKey: process.env.VAPID_PUBLIC_KEY
    });
});

// Приём подписки устройства
app.post("/subscribe", (req, res) => {
    const subscription = req.body;

    if (!subscription || !subscription.endpoint ||
        !subscription.keys) {
        return res.status(400).json({
            error: "Invalid subscription"
        });
    }

    const exists = subscriptions.some(
        item => item.endpoint === subscription.endpoint
    );

    if (!exists) {
        subscriptions.push(subscription);
    }

    res.status(201).json({
        message: "Subscription received"
    });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("SleepCycle server started");
});
