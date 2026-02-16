import express from "express";
import eventController from "../controllers/eventController";

const router = express.Router();

router.get("/next", eventController.getNextEvent);

export default router;
