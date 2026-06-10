import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const Log = async (
  stack,
  level,
  packageName,
  message
) => {
  try {
    await axios.post(
      `${process.env.BASE_URL}/logs`,
      {
        stack,
        level,
        package: packageName,
        message: message.slice(0, 48),
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
        },
      }
    );
  } catch {}
};