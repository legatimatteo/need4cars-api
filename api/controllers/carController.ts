import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/apiResponseHandler";
import { isError, isPrismaClientKnownRequestError } from "../utils/typeGuard";

import carService from "../services/carServices";

class carController {
  async getAllCars(req: Request, res: Response) {
    try {
      const cars = await carService.getAllCars();
      sendSuccess(res, 200, cars, "Cars retrieved successfully.");
    } catch (error) {
      if (isError(error)) {
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }

  async getCarByPlate(req: Request, res: Response) {
    const plate = req.params.plate;

    if (!plate) {
      return sendError(res, 400, "Plate value is missing.");
    }

    try {
      const car = await carService.getCarByPlate(plate);
      if (!car) {
        sendError(res, 404, "Car not found.");
      }
      sendSuccess(res, 200, car, "Car retrieved successfully.");
    } catch (error) {
      if (isError(error)) {
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }

  async createCar(req: Request, res: Response) {
    const car = req.body;

    if (!car.plate) {
      sendError(res, 400, "Plate is required.");
    }

    try {
      const newCar = await carService.createCar(car);
      sendSuccess(res, 201, newCar, "Car created successfully.");
    } catch (error) {
      if (isError(error)) {
        if (error.message.includes("plate")) {
          return sendError(res, 409, error.message);
        }

        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }

  async updateCar(req: Request, res: Response) {
    const id = parseInt(req.body.id);
    const plate = req.body.plate;
    const updatedBody = req.body.update;

    if (isNaN(id) && !plate) {
      return sendError(res, 400, "Either 'id' or 'plate' is required.");
    }

    try {
      const updatedCar = await carService.updateCar(id, plate, updatedBody);

      sendSuccess(res, 200, updatedCar, "Car updated successfully.");
    } catch (error: unknown) {
      if (isPrismaClientKnownRequestError(error)) {
        if (error.code === "P2025") {
          return sendError(res, 404, "Car not found.");
        }
        if (error.code === "P2002" && Array.isArray(error.meta?.target)) {
          if (error.meta?.target?.includes("plate")) {
            return sendError(
              res,
              409,
              "An car with this plate already exists.",
            );
          }
          if (error.meta?.target?.includes("phone")) {
            return sendError(
              res,
              409,
              "An car with this phone already exists.",
            );
          }
        }
      }
      if (isError(error)) {
        console.error("Error in updateCar controller:", error.message);
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }
}

export default new carController();
