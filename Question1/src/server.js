import express from "express";
import dotenv from "dotenv";
import { getDepots, getVehicles } from "./apiService.js";
import { solveKnapsack } from "./knapsack.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.get("/schedule", async (req, res) => {
  try {
    const depotResponse = await getDepots();
    const vehicleResponse = await getVehicles();

    const depots = depotResponse.depots;
    const vehicles = vehicleResponse.vehicles;

    const result = depots.map((depot) => {
      const optimization = solveKnapsack(
        vehicles,
        depot.MechanicHours
      );

      return {
        depotId: depot.ID,
        mechanicHours: depot.MechanicHours,
        maxImpact: optimization.maxImpact,
        selectedTasks: optimization.selectedTasks,
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});