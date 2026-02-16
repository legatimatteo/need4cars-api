import express from "express";

const router = express.Router();

// import attendeeRoutes from "./attendeeRoutes";
// router.use("/attendees", attendeeRoutes);
//
// import carRoutes from "./carRoutes";
// router.use("/cars", carRoutes);

import subscriptionRoutes from "./subscriptionRoutes";
router.use("/events", subscriptionRoutes);

import eventRoutes from "./eventRoutes";
router.use("/events", eventRoutes);

import packageRoutes from "./packageRoutes";
router.use("/package", packageRoutes);

/**
 * Service status route
 */
router.get("/status", (req, res) => {
  const status = {
    Status: "Running",
    timestamp: new Date().toLocaleString("it-IT", {
      timeZone: "Europe/Rome",
    }),
  };

  res.send(status);
});

export default router;
