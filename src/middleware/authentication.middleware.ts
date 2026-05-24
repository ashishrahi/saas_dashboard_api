import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ApiError } from "../utilis/AppError";

export interface JwtPayload {
  userId: string;
  tenantId: string;
  role: string;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    // 🔴 Token missing
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError("Unauthorized - Token missing", 401);
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new ApiError("Unauthorized - Token missing", 401);
    }

    // 🔐 Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as JwtPayload;

    // 🔥 attach user
    req.user = decoded;

    next();
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      return next(new ApiError("Token expired", 401));
    }

    return next(new ApiError("Unauthorized - Invalid token", 401));
  }
};