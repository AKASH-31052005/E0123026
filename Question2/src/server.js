import express from "express";
import dotenv from "dotenv";
import { getNotifications } from "./notificationService.js";
import { getTop10Notifications } from "./priorityInbox.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Question 2 Notification Service Running",
  });
});

app.get("/notifications", async (req, res) => {
  try {
    const notifications = await getNotifications();

    res.json(notifications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/priority-notifications", async (req, res) => {
  try {
    const notifications = await getNotifications();

    const top10 =
      getTop10Notifications(notifications);

    res.json(top10);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

