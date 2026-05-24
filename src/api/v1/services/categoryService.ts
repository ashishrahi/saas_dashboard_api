import { ICategory } from "../../../types/categoryTypes";
import { CategoryRepository } from "../repository/index";
import { MESSAGES } from "../../../messages/messages";
import { ApiError } from "../../../utilis/AppError";

// CREATE CATEGORY
export const createCategoryService = async (payload: ICategory) => {
  
    const created = await CategoryRepository.createCategory(payload);

    return {
      message: MESSAGES.CATEGORY.CREATE_SUCCESS,
      data: created
    };
 
};

// GET ALL CATEGORIES
// Supports filters: name (string, partial match), isActive ("true"/"false")
export const getCategoriesService = async (rawQuery: any = {}) => {
  const query: Partial<ICategory> = {};

  if (typeof rawQuery.name === "string" && rawQuery.name.trim()) {
    (query as any).name = { $regex: rawQuery.name.trim(), $options: "i" };
  }

  if (typeof rawQuery.isActive === "string") {
    query.isActive = rawQuery.isActive === "true";
  }

  const categories = await CategoryRepository.findCategories(query);

  return {
    message: MESSAGES.CATEGORY.FETCH_SUCCESS,
    data: categories,
  };
};

// GET ONE CATEGORY
export const getCategoryDetailService = async (id: string) => {
 
    const existing = await CategoryRepository.findCategoryById(id);

    if (!existing) {
      return { success: false, message: MESSAGES.CATEGORY.FETCH_FAILED };
    }

    return {
      message: MESSAGES.CATEGORY.FETCH_SUCCESS,
      data: existing,
    };
 
};

// UPDATE CATEGORY
export const updateCategoryService = async (id: string, payload: ICategory) => {

    const updated = await CategoryRepository.updateCategory(id, payload);

    if (!updated) {
      throw new ApiError("Failed to update category", 400)
    }

    return {
      message: MESSAGES.CATEGORY.UPDATE_SUCCESS,
      data: updated,
    };
 
};

// DELETE CATEGORY
export const deleteCategoryService = async (id: string) => {

    const deleted = await CategoryRepository.deleteCategory(id);

    if (!deleted) {
        throw new ApiError("Failed to delete category", 400)
        
    }

    return {
      message: MESSAGES.CATEGORY.DELETE_SUCCESS,
      data: deleted,
    };

};
