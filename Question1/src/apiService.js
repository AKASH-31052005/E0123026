import axios from "axios";
import dotenv from "dotenv";
import { Log } from "./logger.js";

dotenv.config();




const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
  },
});



export const getDepots = async () => {
  try {
    await Log(
      "backend",
      "info",
      "service",
      "Fetching depots"
    );

    const response = await api.get("/depots");

    return response.data;
  } catch (error) {
    await Log(
      "backend",
      "error",
      "service",
      `Depot fetch failed: ${error.message}`
    );

    throw error;
  }
};


export const getVehicles = async () => {
  try {
    await Log(
      "backend",
      "info",
      "service",
      "Fetching vehicles"
    );

    const response = await api.get("/vehicles");

    return response.data;
  } catch (error) {
    await Log(
      "backend",
      "error",
      "service",
      `Vehicle fetch failed: ${error.message}`
    );

    throw error;
  }
};



