import { Request, Response, NextFunction } from "express";
import { sendError } from "../utils/apiResponseHandler";
import dotenv from "dotenv";

dotenv.config();
const secretToken: string | undefined = process.env.SECRET_TOKEN;

const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  if (!secretToken) {
    console.error("SECRET_TOKEN is not defined in the .env file!");
    return sendError(res, 500, "Server configuration error.");
  }

  const authHeader: string | undefined = req.headers.authorization;

  if (!authHeader) {
    return sendError(res, 401, "Access Denied: No token provided.");
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return sendError(
      res,
      401,
      'Access Denied: Invalid token format (requires "Bearer token").',
    );
  }

  const token: string = parts[1];

  if (token === secretToken) {
    next();
  } else {
    return sendError(res, 403, "Access Denied: Invalid token.");
  }
};

export default verifyToken;
