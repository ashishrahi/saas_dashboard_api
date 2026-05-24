import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { CategoryService } from "../services";
import { ApiResponse } from "../../../utilis/ApiResponse";

// CREATE CATEGORY
export const createCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body;
    const { message, data } =
      await CategoryService.createCategoryService(payload);

    return res.status(StatusCodes.CREATED).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};

// GET ALL CATEGORIES (supports query filters)
export const getCategoriesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.query;

    const { message, data } = await CategoryService.getCategoriesService(query);

    return res.status(StatusCodes.OK).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};

// GET CATEGORY DETAILS
export const getCategoryDetailsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { message, data } =
      await CategoryService.getCategoryDetailService(id);

    return res.status(StatusCodes.OK).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};

// UPDATE CATEGORY
export const updateCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const { message, data } = await CategoryService.updateCategoryService(
      id,
      payload,
    );

    return res.status(StatusCodes.OK).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};

// DELETE CATEGORY
export const deleteCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { message, data } = await CategoryService.deleteCategoryService(id);

    return res.status(StatusCodes.OK).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};
