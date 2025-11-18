import Feature from "../../../models/featureModel";
import { IFeature } from "../../../types/featureTypes";
import { Document } from "mongoose";

export interface IFeatureDocument extends IFeature, Document {}

export const FeatureRepository = {
  // CREATE
  createFeature: async (payload: IFeature): Promise<IFeatureDocument> => {
    try {
      const newFeature = new Feature(payload);
      return await newFeature.save();
    } catch (error) {
      console.error("Error creating feature:", error);
      throw new Error("Could not create feature");
    }
  },

  // FIND ALL OR FILTER
  findFeatures: async (
    query: Partial<IFeature> = {}
  ): Promise<IFeatureDocument[]> => {
    try {
      return await Feature.find(query);
    } catch (error) {
      console.error("Error fetching features:", error);
      throw new Error("Could not fetch features");
    }
  },

  // FIND ONE
  findOneFeature: async (
    query: Partial<IFeature>
  ): Promise<IFeatureDocument | null> => {
    try {
      return await Feature.findOne(query);
    } catch (error) {
      console.error("Error fetching feature:", error);
      throw new Error("Could not fetch feature");
    }
  },

  // FIND BY ID
  findFeatureById: async (id: string): Promise<IFeatureDocument | null> => {
    try {
      return await Feature.findById(id);
    } catch (error) {
      console.error("Error fetching feature by id:", error);
      throw new Error("Could not fetch feature");
    }
  },

  // UPDATE
  updateFeature: async (
    id: string,
    payload: Partial<IFeature>
  ): Promise<IFeatureDocument | null> => {
    try {
      return await Feature.findByIdAndUpdate(id, payload, { new: true });
    } catch (error) {
      console.error("Error updating feature:", error);
      throw new Error("Could not update feature");
    }
  },

  // SOFT DELETE
  deleteFeature: async (id: string): Promise<IFeatureDocument | null> => {
    try {
      return await Feature.findByIdAndUpdate(
        id,
        { isActive: false, deletedAt: new Date() },
        { new: true }
      );
    } catch (error) {
      console.error("Error deleting feature:", error);
      throw new Error("Could not delete feature");
    }
  },
};
