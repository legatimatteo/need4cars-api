import dotenv from "dotenv";
dotenv.config();

import express from "express";
const app = express();

const PORT = process.env.API_PORT || 3000;

import cors from "cors";
app.use(cors());
app.use(express.json());

import verifyToken from "./middleware/authMiddleware";

import router from "./routes/_routes";
app.use("/api", verifyToken, router);

if (process.env.EXEC_SERVER) {
  app.listen(PORT, () => {
    console.log("Server running on port: " + PORT);
  });
}

export default app;
