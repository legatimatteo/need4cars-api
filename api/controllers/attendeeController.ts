import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/apiResponseHandler";
import { isError, isPrismaClientKnownRequestError } from "../utils/typeGuard";

import attendeeService from "../services/attendeeServices";

class attendeeController {
  async getAllAttendees(req: Request, res: Response) {
    try {
      const attendees = await attendeeService.getAllAttendees();
      sendSuccess(res, 200, attendees, "Attendees retrieved successfully.");
    } catch (error) {
      if (isError(error)) {
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }

  async getAttendeeByEmail(req: Request, res: Response) {
    const email = req.params.email;

    if (!email) {
      return sendError(res, 400, "Email value is missing.");
    }

    try {
      const attendee = await attendeeService.getAttendeeByEmail(email);
      if (!attendee) {
        sendError(res, 404, "Attendee not found.");
      }
      sendSuccess(res, 200, attendee, "Attendee retrieved successfully.");
    } catch (error) {
      if (isError(error)) {
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }

  async createAttendee(req: Request, res: Response) {
    const attendee = req.body;

    if (!attendee.firstname || !attendee.email || !attendee.phone) {
      sendError(res, 400, "Name, Email and Phone Number are required");
    }

    try {
      const newUser = await attendeeService.createAttendee(attendee);
      sendSuccess(res, 201, newUser, "User created successfully.");
    } catch (error) {
      if (isError(error)) {
        if (error.message.includes("email")) {
          return sendError(res, 409, error.message);
        }
        if (error.message.includes("phone")) {
          return sendError(res, 409, error.message);
        }

        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }

  async updateAttendee(req: Request, res: Response) {
    const id = parseInt(req.body.id);
    const email = req.body.email;
    const updatedBody = req.body.update;

    if (isNaN(id) && !email) {
      return sendError(res, 400, "Either 'id' or 'email' is required.");
    }

    try {
      const updatedAttendee = await attendeeService.updateAttendee(
        id,
        email,
        updatedBody,
      );

      sendSuccess(res, 200, updatedAttendee, "Attendee updated successfully.");
    } catch (error: unknown) {
      if (isPrismaClientKnownRequestError(error)) {
        if (error.code === "P2025") {
          return sendError(res, 404, "Attendee not found.");
        }
        if (error.code === "P2002" && Array.isArray(error.meta?.target)) {
          if (error.meta?.target?.includes("email")) {
            return sendError(
              res,
              409,
              "An attendee with this email already exists.",
            );
          }
          if (error.meta?.target?.includes("phone")) {
            return sendError(
              res,
              409,
              "An attendee with this phone already exists.",
            );
          }
        }
      }
      if (isError(error)) {
        console.error("Error in updateAttendee controller:", error.message);
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }
}

export default new attendeeController();
