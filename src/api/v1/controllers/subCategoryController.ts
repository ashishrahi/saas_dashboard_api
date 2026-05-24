import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { SubCategoryService } from "../services";

// CREATE SUBCATEGORY
export const createSubCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payload = req.body;
    const { message, data } =
      await SubCategoryService.createSubCategoryService(payload);

    return res
      .status(StatusCodes.CREATED)
      .json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

// GET ALL SUBCATEGORIES (supports query filters)
export const getSubCategoriesController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const query = req.query;

    const { message, data } =
      await SubCategoryService.getSubCategoriesService(query);

    return res
      .status(StatusCodes.OK)
      .json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

// GET SUBCATEGORY DETAILS
export const getSubCategoryDetailsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const { message, data } =
      await SubCategoryService.getSubCategoryDetailService(id);

    return res
      .status(StatusCodes.OK)
      .json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

// UPDATE SUBCATEGORY
export const updateSubCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const { message, data } =
      await SubCategoryService.updateSubCategoryService(id, payload);

    return res
      .status(StatusCodes.OK)
      .json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

// DELETE SUBCATEGORY
export const deleteSubCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const { message, data } =
      await SubCategoryService.deleteSubCategoryService(id);

    return res
      .status(StatusCodes.OK)
      .json({ success: true, message, data });
  } catch (error) {
    next(error);
  }
};

