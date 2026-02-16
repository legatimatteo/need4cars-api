import prisma from "../config/prisma";
import { Prisma } from "../../prisma/generated/prisma";

class AttendeesCarsService {
  async createRelationAttendeeToCar(
    _attendeesCarsData: Prisma.AttendeesCarsCreateInput,
  ) {
    try {
      const attendeesCars = await prisma.attendeesCars.create({
        data: _attendeesCarsData,
      });
      return attendeesCars;
    } catch (error: any) {
      if (error.code === "P2002") {
        throw new Error("Attendee-Car relation already exists.");
      }
      console.error("Error creating 'Attendee - Car' relation:", error);
      throw new Error("Unable to create 'Attendee - Car' relation.");
    }
  }

  async getAttendeeCarRelation(_attendee_id: number, _car_id: number) {
    try {
      const attendeesCars = await prisma.attendeesCars.findUnique({
        where: {
          attendee_id_car_id: {
            attendee_id: _attendee_id,
            car_id: _car_id,
          },
        },
      });
      return attendeesCars;
    } catch (error) {
      console.error("Error fetching Attendee-Car relation:", error);
      throw new Error(
        "Could not retrieve Attendee-Car relationship due to a system error.",
      );
    }
  }

  async getOrCreateRelation(_attendee_id: number, _car_id: number) {
    try {
      // 1. Tenta di trovare la relazione esistente
      const existingRelation = await this.getAttendeeCarRelation(
        _attendee_id,
        _car_id,
      );

      // 2. Se la relazione esiste, la restituisce
      if (existingRelation) {
        return existingRelation;
      }

      // 3. Se la relazione non esiste, la crea
      const newRelation = await this.createRelationAttendeeToCar({
        Attendee: { connect: { id: _attendee_id } },
        Car: { connect: { id: _car_id } },
      });
      return newRelation;
    } catch (error: any) {
      console.error("Error in getOrCreateRelation:", error);
      throw error;
    }
  }
}

export default new AttendeesCarsService();
