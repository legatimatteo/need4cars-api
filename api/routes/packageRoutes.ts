import express from "express";
import packageController from "../controllers/packageController";
const router = express.Router();

router.get("/:event_id", packageController.getEventPackages);

export default router;
