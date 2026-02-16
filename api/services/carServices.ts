import prisma from "../config/prisma";
import { Prisma } from "../../prisma/generated/prisma";

class CarServices {
  async getAllCars() {
    try {
      const cars = await prisma.car.findMany();
      return cars;
    } catch (error) {
      console.error("Error fetching cars: ", error);
      throw new Error("Unable to retrieve cars.");
    }
  }

  async getCarByPlate(_plate: string) {
    try {
      const car = await prisma.car.findUnique({
        where: { plate: _plate },
      });
      return car;
    } catch (error) {
      console.error("Error fetching car by plate:", error);
      throw new Error("Unable to retrieve the car.");
    }
  }

  async createCar(_carData: Prisma.CarCreateInput) {
    console.log(_carData);
    try {
      const newCar = await prisma.car.create({
        data: _carData,
      });
      return newCar;
    } catch (error: any) {
      if (error.code === "P2002") {
        if (error.meta?.target?.includes("plate")) {
          throw new Error("An car with this plate already exists.");
        }
      }
      console.error("Error creating car:", error);
      throw new Error("Unable to create car.");
    }
  }

  async updateCar(
    _id: number,
    _plate: string,
    _carData: Prisma.CarUpdateInput,
  ) {
    try {
      const condition = _id ? { id: _id } : { plate: _plate };
      const updatedUser = await prisma.car.update({
        where: condition,
        data: _carData,
      });

      return updatedUser;
    } catch (error: any) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") {
          throw new Error("Car not found.");
        }
        if (error.code === "P2002" && typeof error.meta?.target === "string") {
          if (error.meta?.target?.includes("plate")) {
            throw new Error("An car with this plate already exists.");
          }
        }
      }
      console.error("Error updating car:", error);
      throw new Error("Unable to update car.");
    }
  }

  async getOrCreateCar(_carData: Prisma.CarCreateInput) {
    try {
      const existingCar = await this.getCarByPlate(_carData.plate);

      if (existingCar) {
        return existingCar;
      }

      const newCar = await this.createCar(_carData);
      return newCar;
    } catch (error: any) {
      console.error("Error in getOrCreateCar:", error);
      throw error;
    }
  }
}

export default new CarServices();
