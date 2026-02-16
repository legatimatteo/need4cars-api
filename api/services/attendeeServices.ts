import prisma from "../config/prisma";
import { Prisma } from "../../prisma/generated/prisma";

class AttendeeService {
  async getAllAttendees() {
    try {
      const attendees = await prisma.attendee.findMany();
      return attendees;
    } catch (error) {
      console.error("Error fetching attendees: ", error);
      throw new Error("Unable to retrieve attendees.");
    }
  }

  async getAttendeeByEmail(_email: string) {
    try {
      const attendee = await prisma.attendee.findUnique({
        where: { email: _email },
      });
      return attendee;
    } catch (error) {
      console.error("Error fetching attendee by email:", error);
      throw new Error("Unable to retrieve the attendee.");
    }
  }

  async createAttendee(_attendeeData: Prisma.AttendeeCreateInput) {
    console.log(_attendeeData);
    try {
      const newAttendee = await prisma.attendee.create({
        data: _attendeeData,
      });
      return newAttendee;
    } catch (error: any) {
      if (error.code === "P2002") {
        if (error.meta?.target?.includes("email")) {
          throw new Error("An attendee with this email already exists.");
        }

        if (error.meta?.target?.includes("phone")) {
          throw new Error("An attendee with this phone number already exists.");
        }
      }
      console.error("Error creating attendee:", error);
      throw new Error("Unable to create attendee.");
    }
  }

  async updateAttendee(
    _id: number,
    _email: string,
    _attendeeData: Prisma.AttendeeUpdateInput,
  ) {
    try {
      const condition = _id ? { id: _id } : { email: _email };
      const updatedUser = await prisma.attendee.update({
        where: condition,
        data: _attendeeData,
      });

      return updatedUser;
    } catch (error: any) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") {
          throw new Error("Attendee not found.");
        }
        if (error.code === "P2002" && typeof error.meta?.target === "string") {
          if (error.meta?.target?.includes("email")) {
            throw new Error("An attendee with this email already exists.");
          }
        }
        if (error.code === "P2002" && typeof error.meta?.target === "string") {
          if (error.meta?.target?.includes("phone")) {
            throw new Error("An attendee with this phone already exists.");
          }
        }
      }
      console.error("Error updating attendee:", error);
      throw new Error("Unable to update attendee.");
    }
  }

  async getOrCreateAttendee(_attendeeData: Prisma.AttendeeCreateInput) {
    try {
      const existingAttendee = await this.getAttendeeByEmail(
        _attendeeData.email,
      );

      if (existingAttendee) {
        return existingAttendee;
      }

      const newAttendee = await this.createAttendee(_attendeeData);
      return newAttendee;
    } catch (error: any) {
      console.error("Error in getOrCreateAttendee:", error);
      throw error;
    }
  }
}

export default new AttendeeService();
