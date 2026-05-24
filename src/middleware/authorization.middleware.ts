import { Response, NextFunction } from "express";
import { ApiError } from "../utilis/AppError";
import { AuthRequest } from "./authentication.middleware";

export const allowRoles = (...allowedRoles: string[]) => {

  return (req: AuthRequest, res: Response, next: NextFunction) => {
    
    //  No user
    if (!req.user) {
      return next(new ApiError("Unauthorized", 401));
    }

    // Role missing
    if (!req.user.role) {
      return next(new ApiError("Unauthorized - Role missing", 401));
    }

    // Role not allowed
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError("Access Denied", 403));
    }

    next();
  };
};