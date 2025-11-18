import { ICategory } from "../../../types/categoryTypes";
import { CategoryRepository } from "../repository/index";
import { MESSAGES } from "../../../messages/messages";

// CREATE CATEGORY
export const createCategoryService = async (payload: ICategory) => {
  try {
    const created = await CategoryRepository.createCategory(payload);

    return {
      success: true,
      message: MESSAGES.CATEGORY.CREATE_SUCCESS,
      data: created
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// GET ALL CATEGORIES
export const getCategoriesService = async (query: Partial<ICategory> = {}) => {
  try {
    const categories = await CategoryRepository.findCategories(query);

    return {
      success: true,
      message: MESSAGES.CATEGORY.FETCH_SUCCESS,
      data: categories,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// GET ONE CATEGORY
export const getCategoryDetailService = async (id: string) => {
  try {
    const existing = await CategoryRepository.findCategoryById(id);

    if (!existing) {
      return { success: false, message: MESSAGES.CATEGORY.FETCH_FAILED };
    }

    return {
      success: true,
      message: MESSAGES.CATEGORY.FETCH_SUCCESS,
      data: existing,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// UPDATE CATEGORY
export const updateCategoryService = async (id: string, payload: ICategory) => {
  try {
    const updated = await CategoryRepository.updateCategory(id, payload);

    if (!updated) {
      return { success: false, message: MESSAGES.CATEGORY.UPDATE_FAILED };
    }

    return {
      success: true,
      message: MESSAGES.CATEGORY.UPDATE_SUCCESS,
      data: updated,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// DELETE CATEGORY
export const deleteCategoryService = async (id: string) => {
  try {
    const deleted = await CategoryRepository.deleteCategory(id);

    if (!deleted) {
      return { success: false, message: MESSAGES.CATEGORY.DELETE_FAILED };
    }

    return {
      success: true,
      message: MESSAGES.CATEGORY.DELETE_SUCCESS,
      data: deleted,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};
