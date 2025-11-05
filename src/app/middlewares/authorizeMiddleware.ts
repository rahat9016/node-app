import { NextFunction, Response } from "express";
import httpStatus from "http-status";
import sendResponse from "../../shared/sendResponse";

export const authorize =
  (...allowedRoles: string[]) =>
  (req: any, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return sendResponse(res, {
        statusCode: httpStatus.UNAUTHORIZED,
        success: false,
        message: "Unauthorized: No user found",
      });
    }

    // If token contains string type instead of object
    if (typeof user === "string") {
      return sendResponse(res, {
        statusCode: httpStatus.FORBIDDEN,
        success: false,
        message: "Invalid token payload",
      });
    }

    if (!allowedRoles.includes(user.role)) {
      return sendResponse(res, {
        statusCode: httpStatus.FORBIDDEN,
        success: false,
        message: "Access denied: Admins only",
      });
    }

    next();
  };
