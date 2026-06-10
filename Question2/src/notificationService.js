import axios from "axios";
import dotenv from "dotenv";
import { Log } from "./logger.js";

dotenv.config();

export const getNotifications = async () => {
  await Log(
    "backend",
    "info",
    "service",
    "Fetching notifications"
  );

  const response = await axios.get(
    `${process.env.BASE_URL}/notifications`,
    {
      headers: {
        Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
      },
    }
  );

  return response.data.notifications;
};