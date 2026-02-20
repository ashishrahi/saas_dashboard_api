import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { FeatureService } from "../services";
import { ApiResponse } from "../../../types/ApiResponseTypes";
import { NextFunction } from "express";

// CREATE FEATURE
export const createFeaturesController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;

    const { message, data } =
      (await FeatureService.createFeatureService(payload)) as ApiResponse;

    return res.status(StatusCodes.CREATED).json({ success: true, message, data });
  } catch (error) {
     next(error)
  }
};

// GET ALL FEATURES
export const getFeaturesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message, data, pagination } =
      (await FeatureService.getFeaturesService(req.query))

    return res
      .status(StatusCodes.OK)
      .json({ success: true, message, data, pagination });
  } catch (error) {
    next(error);
  }
};

// GET ONE FEATURE
export const detailsFeaturesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { message, data } =
      (await FeatureService.detailFeatureService(id)) as ApiResponse;

    return res.status(StatusCodes.OK).json({ success: true, message, data });
  } catch (error) {
   next(error);
  }
};

// UPDATE FEATURE
export const updateFeaturesController = async (req: Request, res: Response, next: NextFunction,) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const { message, data } =
      (await FeatureService.updateFeatureService(id, payload)) as ApiResponse;

    return res.status(StatusCodes.OK).json({ success: true, message, data });
  } catch (error) {
    next(error)
  }
};

// DELETE FEATURE
export const deleteFeaturesController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const { message, data } =
      (await FeatureService.deleteFeatureService(id)) as ApiResponse;

    return res.status(StatusCodes.OK).json({ success: true, message, data });
  } catch (error) {
    next(error)
  }
};
