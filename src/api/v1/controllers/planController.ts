import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { PlanService } from "../services/index";
import { ApiResponse } from "../../../types/ApiResponseTypes";

export const createPlanController = async (req: Request, res: Response) => {
  const { success, message, data } = await PlanService.createPlanService(req.body) as ApiResponse;
  return res.status(success ? StatusCodes.CREATED : StatusCodes.BAD_REQUEST).json({ success, message, data });
};

export const getPlansController = async (req: Request, res: Response) => {
  const { success, message, data } = await PlanService.getPlansService(req.body) as ApiResponse;
  return res.status(success ? StatusCodes.OK : StatusCodes.INTERNAL_SERVER_ERROR).json({ success, message, data });
};

export const detailsPlanController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { success, message, data } = await PlanService.detailPlanService(id) as ApiResponse;
  return res.status(success ? StatusCodes.OK : StatusCodes.NOT_FOUND).json({ success, message, data });
};

export const updatePlanController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { success, message, data } = await PlanService.updatePlanService(id, req.body) as ApiResponse;
  return res.status(success ? StatusCodes.OK : StatusCodes.BAD_REQUEST).json({ success, message, data });
};

export const deletePlanController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { success, message, data } = await PlanService.deletePlanService(id) as ApiResponse;
  return res.status(success ? StatusCodes.OK : StatusCodes.BAD_REQUEST).json({ success, message, data });
};


