import { Response } from "express";

// Generalizzo la struttura della risposta
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code?: string;
    details?: any;
  };
}

export function sendSuccess<T>(
  res: Response,
  statusCode: number,
  data?: T,
  message: string = "Success",
): void {
  const response: ApiResponse<T> = {
    success: true,
    data: data,
    message: message,
  };
  res.status(statusCode).json(response);
}

export function sendError(
  res: Response,
  statusCode: number,
  message: string = "An error occurred",
  errorDetails?: any,
): void {
  const response: ApiResponse<any> = {
    success: false,
    message: message,
    error: {
      details: errorDetails,
    },
  };
  if (process.env.NODE_ENV === "production") {
    delete response.error?.details;
  }
  res.status(statusCode).json(response);
}
