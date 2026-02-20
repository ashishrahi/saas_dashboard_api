import Category from "../../../models/categoryModel";
import { ICategory } from "../../../types/categoryTypes";
import { Document } from "mongoose";

export interface ICategoryDocument extends ICategory, Document {}

export const CategoryRepository = {
  // CREATE
  createCategory: async (payload: ICategory): Promise<ICategoryDocument> => {
    const newCategory = new Category(payload);
    return await newCategory.save();
  },

  // FIND ALL OR FILTER
  findCategories: async (
    query: Partial<ICategory> = {},
  ): Promise<ICategoryDocument[]> => {
    return await Category.find(query);
  },

  // FIND ONE
  findOneCategory: async (
    query: Partial<ICategory>,
  ): Promise<ICategoryDocument | null> => {
    return await Category.findOne(query);
  },

  // FIND BY ID
  findCategoryById: async (id: string): Promise<ICategoryDocument | null> => {
    return await Category.findById(id);
  },

  // UPDATE
  updateCategory: async (
    id: string,
    payload: Partial<ICategory>,
  ): Promise<ICategoryDocument | null> => {
    return await Category.findByIdAndUpdate(id, payload, { new: true });
  },

  // SOFT DELETE
  deleteCategory: async (id: string): Promise<ICategoryDocument | null> => {
    return await Category.findByIdAndUpdate(
      id,
      { isActive: false, deletedAt: new Date() },
      { new: true },
    );
  },
};
