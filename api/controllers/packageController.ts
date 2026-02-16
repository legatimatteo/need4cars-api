import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/apiResponseHandler";
import { isError, isPrismaClientKnownRequestError } from "../utils/typeGuard";

import packageServices from "../services/packageServices";

class packageController {
  async getEventPackages(req: Request, res: Response) {
    const event_id = parseInt(req.params.event_id);
    if (!event_id) {
      return sendError(res, 400, "Event ID is missing.");
    }
    try {
      const packages = await packageServices.getEventPackages(event_id);
      sendSuccess(res, 200, packages, "Packages retrieved successfully.");
    } catch (error) {
      if (isError(error)) {
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }
}

export default new packageController();
