import Feature from "../../../models/featureModel";
import { IFeature } from "../../../types/featureTypes";
import { Document } from "mongoose";

export interface IFeatureDocument extends IFeature, Document {}

export const FeatureRepository = {
  // CREATE
  createFeature: async (payload: IFeature): Promise<IFeatureDocument> => {
    const newFeature = new Feature(payload);
    return await newFeature.save();
  },

  // FIND ALL OR FILTER
  findFeatures: async (
    query: {
      page?: number;
      limit?: number;
      filters?: Partial<IFeature>;
    } = {},
  ): Promise<{
    data: IFeatureDocument[];
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  }> => {
    const { page = 1, limit = 10, filters = {} } = query;

    const { title, description, isActive } = filters;

    const mongoFilters: Partial<IFeature> = {};

    if (title) mongoFilters.title = title;
    if (description) mongoFilters.description = description;
    if (typeof isActive === "boolean") {
      mongoFilters.isActive = isActive;
    }

    const skip = (page - 1) * limit;

    const [data, totalItems] = await Promise.all([
      Feature.find(mongoFilters)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Feature.countDocuments(mongoFilters),
    ]);

    return {
      data,
      page,
      limit,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
    };
  },

  // FIND ONE
  findOneFeature: async (
    query: Partial<IFeature>,
  ): Promise<IFeatureDocument | null> => {
    return await Feature.findOne(query);
  },

  // FIND BY ID
  findFeatureById: async (id: string): Promise<IFeatureDocument | null> => {
    return await Feature.findById(id);
  },

  // UPDATE
  updateFeature: async (
    id: string,
    payload: Partial<IFeature>,
  ): Promise<IFeatureDocument | null> => {
    return await Feature.findByIdAndUpdate(id, payload, { new: true });
  },

  // SOFT DELETE
  deleteFeature: async (id: string): Promise<IFeatureDocument | null> => {
    return await Feature.findByIdAndUpdate(
      id,
      { isActive: false, deletedAt: new Date() },
      { new: true },
    );
  },
};
