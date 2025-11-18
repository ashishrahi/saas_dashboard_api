import Category from "../../../models/categoryModel";
import { ICategory } from "../../../types/categoryTypes";
import { Document } from "mongoose";

export interface ICategoryDocument extends ICategory, Document {}

export const CategoryRepository = {
  // CREATE
  createCategory: async (payload: ICategory): Promise<ICategoryDocument> => {
    try {
      const newCategory = new Category(payload);
      return await newCategory.save();
    } catch (error) {
      console.error("Error creating category:", error);
      throw new Error("Could not create category");
    }
  },

  // FIND ALL OR FILTER
  findCategories: async (
    query: Partial<ICategory> = {}
  ): Promise<ICategoryDocument[]> => {
    try {
      return await Category.find(query);
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw new Error("Could not fetch categories");
    }
  },

  // FIND ONE
  findOneCategory: async (
    query: Partial<ICategory>
  ): Promise<ICategoryDocument | null> => {
    try {
      return await Category.findOne(query);
    } catch (error) {
      console.error("Error fetching category:", error);
      throw new Error("Could not fetch category");
    }
  },

  // FIND BY ID
  findCategoryById: async (id: string): Promise<ICategoryDocument | null> => {
    try {
      return await Category.findById(id);
    } catch (error) {
      console.error("Error fetching category by id:", error);
      throw new Error("Could not fetch category");
    }
  },

  // UPDATE
  updateCategory: async (
    id: string,
    payload: Partial<ICategory>
  ): Promise<ICategoryDocument | null> => {
    try {
      return await Category.findByIdAndUpdate(id, payload, { new: true });
    } catch (error) {
      console.error("Error updating category:", error);
      throw new Error("Could not update category");
    }
  },

  // SOFT DELETE
  deleteCategory: async (id: string): Promise<ICategoryDocument | null> => {
    try {
      return await Category.findByIdAndUpdate(
        id,
        { isActive: false, deletedAt: new Date() },
        { new: true }
      );
    } catch (error) {
      console.error("Error deleting category:", error);
      throw new Error("Could not delete category");
    }
  },
};
