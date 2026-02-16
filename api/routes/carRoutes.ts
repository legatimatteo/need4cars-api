import express from "express";
import carController from "../controllers/carController";

const router = express.Router();

/**
 * @route GET /cars
 * @description Get all cars
 * @access Admin
 */
router.get("/", carController.getAllCars);

/**
 * @route GET /cars/:plate
 * @description Get car by plate
 * @access Admin
 */
router.get("/:plate", carController.getCarByPlate);

/**
 * @route POST /cars
 * @description Create new car
 * @access Public
 */
router.post("/", carController.createCar);

/**
 * @route DELETE /cars/:id
 * @description Delete car by ID
 * @access Admin
 */
// router.delete("/:id", carController.deleteCar);

/**
 * @route PATCH /cars/update
 * @description Update car by ID or plate
 * @access Public
 */
router.patch("/update", carController.updateCar);

export default router;
