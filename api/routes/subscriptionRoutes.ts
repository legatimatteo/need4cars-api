import express from "express";
import subscriptionController from "../controllers/subscriptionController";

const router = express.Router();

router.post("/subscribe", subscriptionController.subscribeToEvent);

router.post("/confirm", subscriptionController.getSubscriptionUsingHash);
export default router;
