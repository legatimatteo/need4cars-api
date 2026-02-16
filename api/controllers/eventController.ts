import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/apiResponseHandler";
import { isError, isPrismaClientKnownRequestError } from "../utils/typeGuard";

import eventServices from "../services/eventServices";

class eventController {
  async getNextEvent(req: Request, res: Response) {
    const now = new Date();
    try {
      const nextEvent = await eventServices.getNextEvent(now);
      sendSuccess(res, 200, nextEvent, "Next event retrieved successfully.");
    } catch (error) {
      if (isError(error)) {
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }
}

export default new eventController();
