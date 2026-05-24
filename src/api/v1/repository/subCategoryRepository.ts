import SubCategory from "../../../models/subCategoryModel";
import { ISubCategory } from "../../../types/subCategoryTypes";
import { Document } from "mongoose";

export interface ISubCategoryDocument extends ISubCategory, Document {}

export const SubCategoryRepository = {
  // CREATE
  createSubCategory: async (
    payload: ISubCategory
  ): Promise<ISubCategoryDocument> => {
    const subCategory = new SubCategory(payload);
    return await subCategory.save();
  },

  // FIND ALL OR FILTER
  findSubCategories: async (
    query: Partial<ISubCategory> = {}
  ): Promise<ISubCategoryDocument[]> => {
    return await SubCategory.find(query).populate("categoryId");
  },

  // FIND ONE
  findOneSubCategory: async (
    query: Partial<ISubCategory>
  ): Promise<ISubCategoryDocument | null> => {
    return await SubCategory.findOne(query).populate("categoryId");
  },

  // FIND BY ID
  findSubCategoryById: async (
    id: string
  ): Promise<ISubCategoryDocument | null> => {
    return await SubCategory.findById(id).populate("categoryId");
  },

  // UPDATE
  updateSubCategory: async (
    id: string,
    payload: Partial<ISubCategory>
  ): Promise<ISubCategoryDocument | null> => {
    return await SubCategory.findByIdAndUpdate(id, payload, { new: true });
  },

  // SOFT DELETE
  deleteSubCategory: async (
    id: string
  ): Promise<ISubCategoryDocument | null> => {
    return await SubCategory.findByIdAndUpdate(
      id,
      { isActive: false, deletedAt: new Date() },
      { new: true }
    );
  },
};

