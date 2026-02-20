import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { PlanService } from "../services/index";
import { ApiResponse } from "../../../types/ApiResponseTypes";

export const createPlanController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message, data } = (await PlanService.createPlanService(
      req.body,
    )) 
    return res
      .status(StatusCodes.CREATED)
      .json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

export const getPlansController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {  message, data } = (await PlanService.getPlansService(
      req.body,
    )) 
    return res
      .status( StatusCodes.OK)
      .json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

export const detailsPlanController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { message, data } = (await PlanService.detailPlanService(
      id,
    )) 
    return res.status(StatusCodes.OK).json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

export const updatePlanController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { message, data } = (await PlanService.updatePlanService(
      id,
      req.body,
    )) 
    return res.status(StatusCodes.OK).json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

export const deletePlanController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const {  message, data } = (await PlanService.deletePlanService(
      id,
    )) 
    return res
      .status(StatusCodes.OK )
      .json({ success:true, message, data });
  } catch (error) {
     next(error)
  }
};
