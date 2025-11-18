import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { FeatureService } from "../services";
import { ApiResponse } from "../../../types/ApiResponseTypes";

// CREATE FEATURE
export const createFeaturesController = async (req: Request, res: Response) => {
  try {
    const payload = req.body;

    const { success, message, data } =
      (await FeatureService.createFeatureService(payload)) as ApiResponse;

    return res
      .status(StatusCodes.CREATED)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error creating feature", error });
  }
};

// GET ALL FEATURES
export const getFeaturesController = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const { success, message, data } =
      (await FeatureService.getFeaturesService(payload)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error fetching features", error });
  }
};

// GET ONE FEATURE
export const detailsFeaturesController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { success, message, data } =
      (await FeatureService.detailFeatureService(id)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error fetching feature", error });
  }
};

// UPDATE FEATURE
export const updateFeaturesController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const { success, message, data } =
      (await FeatureService.updateFeatureService(id, payload)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error updating feature", error });
  }
};

// DELETE FEATURE
export const deleteFeaturesController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { success, message, data } =
      (await FeatureService.deleteFeatureService(id)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error deleting feature", error });
  }
};
