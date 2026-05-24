import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { authService } from "../services/index";
import { ApiResponse } from "../../../types/ApiResponseTypes";

// Register
export const registerController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;

    const { success, message, data } = (await authService.registerService(
      payload
    )) as ApiResponse;

    res.status(StatusCodes.OK).json({ success, message, data });
  } catch (error) {
    next(error);
  }
};
// Login — body: { email, password } only; tenantId is derived in the service
export const loginController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body =
      req.body && typeof req.body === "object" ? req.body : {};
    const email =
      typeof body.email === "string" ? body.email.trim() : "";
    const password =
      typeof body.password === "string" ? body.password : "";

    const { success, message, data } = (await authService.loginService({
      email,
      password,
    })) as ApiResponse;
    res.status(StatusCodes.OK).json({ success, message, data });
  } catch (error) {
    next(error);
  }
};
//  refreshToken
export const refreshTokenController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;
    const { success, message, data } = (await authService.refreshService(
      payload
    )) as ApiResponse;
    res.status(StatusCodes.OK).json({ success, message, data });
  } catch (error) {
   next(error);
  }
};

export const logoutController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const refreshToken =
      (req.body?.refreshToken as string | undefined) ??
      req.cookies?.refreshToken;
    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: "Refresh token is required in body or cookie",
      });
    }
    const { success, message } = (await authService.logoutService(
      { refreshToken }
    )) as ApiResponse;
    // Clear cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    res.status(StatusCodes.OK).json({ success, message });
  } catch (error) {
    next(error);
  }
};
