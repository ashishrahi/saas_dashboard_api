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
// Login
export const loginController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;
    const { success, message, data } = (await authService.loginService(
      payload
    )) as ApiResponse;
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
