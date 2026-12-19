import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import appointmentRoutes from "./routes/appointment.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/appointments", appointmentRoutes);

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();