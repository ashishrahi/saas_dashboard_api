import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { CategoryService } from "../services";
import { ApiResponse } from "../../../types/ApiResponseTypes";

// CREATE CATEGORY
export const createCategoryController = async (req: Request, res: Response) => {
  try {
    const payload = req.body;

    const { success, message, data } =
      (await CategoryService.createCategoryService(payload)) as ApiResponse;

    return res
      .status(StatusCodes.CREATED)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error creating category", error });
  }
};

// GET ALL CATEGORIES
export const getCategoriesController = async (req: Request, res: Response) => {
  try {
    const payload = req.body;

    const { success, message, data } =
      (await CategoryService.getCategoriesService(payload)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error fetching categories", error });
  }
};

// GET CATEGORY DETAILS
export const getCategoryDetailsController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { success, message, data } =
      (await CategoryService.getCategoryDetailService(id)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error fetching category details", error });
  }
};

// UPDATE CATEGORY
export const updateCategoryController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const { success, message, data } =
      (await CategoryService.updateCategoryService(id, payload)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error updating category", error });
  }
};

// DELETE CATEGORY
export const deleteCategoryController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { success, message, data } =
      (await CategoryService.deleteCategoryService(id)) as ApiResponse;

    return res
      .status(StatusCodes.OK)
      .json({ success, message, data });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Error deleting category", error });
  }
};
