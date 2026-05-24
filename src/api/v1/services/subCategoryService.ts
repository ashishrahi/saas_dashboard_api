import { ISubCategory } from "../../../types/subCategoryTypes";
import { SubCategoryRepository } from "../repository/index";
import { MESSAGES } from "../../../messages/messages";
import { ApiError } from "../../../utilis/AppError";

// CREATE SUBCATEGORY
export const createSubCategoryService = async (payload: ISubCategory) => {
  const created = await SubCategoryRepository.createSubCategory(payload);

  return {
    message: MESSAGES.SUBCATEGORY.CREATE_SUCCESS,
    data: created,
  };
};

// GET ALL SUBCATEGORIES
// Supports filters: name (string, partial), categoryId (string), isActive ("true"/"false")
export const getSubCategoriesService = async (rawQuery: any = {}) => {
  const query: Partial<ISubCategory> = {};

  if (typeof rawQuery.name === "string" && rawQuery.name.trim()) {
    (query as any).name = { $regex: rawQuery.name.trim(), $options: "i" };
  }

  if (typeof rawQuery.categoryId === "string" && rawQuery.categoryId.trim()) {
    (query as any).categoryId = rawQuery.categoryId.trim();
  }

  if (typeof rawQuery.isActive === "string") {
    query.isActive = rawQuery.isActive === "true";
  }

  const subCategories = await SubCategoryRepository.findSubCategories(query);

  return {
    message: MESSAGES.SUBCATEGORY.FETCH_SUCCESS,
    data: subCategories,
  };
};

// GET ONE SUBCATEGORY
export const getSubCategoryDetailService = async (id: string) => {
  const existing = await SubCategoryRepository.findSubCategoryById(id);

  if (!existing) {
    return { success: false, message: MESSAGES.SUBCATEGORY.FETCH_FAILED };
  }

  return {
    message: MESSAGES.SUBCATEGORY.FETCH_SUCCESS,
    data: existing,
  };
};

// UPDATE SUBCATEGORY
export const updateSubCategoryService = async (
  id: string,
  payload: ISubCategory
) => {
  const updated = await SubCategoryRepository.updateSubCategory(id, payload);

  if (!updated) {
    throw new ApiError("Failed to update subcategory", 400);
  }

  return {
    message: MESSAGES.SUBCATEGORY.UPDATE_SUCCESS,
    data: updated,
  };
};

// DELETE SUBCATEGORY
export const deleteSubCategoryService = async (id: string) => {
  const deleted = await SubCategoryRepository.deleteSubCategory(id);

  if (!deleted) {
    throw new ApiError("Failed to delete subcategory", 400);
  }

  return {
    message: MESSAGES.SUBCATEGORY.DELETE_SUCCESS,
    data: deleted,
  };
};

