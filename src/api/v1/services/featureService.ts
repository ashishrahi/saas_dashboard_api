import { IFeature } from "../../../types/featureTypes";
import { FeatureRepository } from "../repository";
import { MESSAGES } from "../../../messages/messages";

// CREATE FEATURE
export const createFeatureService = async (payload: IFeature) => {
  try {
    const created = await FeatureRepository.createFeature(payload);

    return {
      success: true,
      message: MESSAGES.FEATURE.CREATE_SUCCESS,
      data: created
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// GET ALL FEATURES
export const getFeaturesService = async (query: Partial<IFeature> = {}) => {
  try {
    const features = await FeatureRepository.findFeatures(query);

    return {
      success: true,
      message: MESSAGES.FEATURE.FETCH_SUCCESS,
      data: features,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// GET ONE FEATURE
export const detailFeatureService = async (id: string) => {
  try {
    const existing = await FeatureRepository.findFeatureById(id);

    if (!existing) {
      return { success: false, message: MESSAGES.FEATURE.FETCH_FAILED };
    }

    return {
      success: true,
      message: MESSAGES.FEATURE.FETCH_SUCCESS,
      data: existing,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// UPDATE FEATURE
export const updateFeatureService = async (id: string, payload: IFeature) => {
  try {
    const updated = await FeatureRepository.updateFeature(id, payload);

    if (!updated) {
      return { success: false, message: MESSAGES.FEATURE.UPDATE_FAILED };
    }

    return {
      success: true,
      message: MESSAGES.FEATURE.UPDATE_SUCCESS,
      data: updated,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};

// DELETE FEATURE
export const deleteFeatureService = async (id: string) => {
  try {
    const deleted = await FeatureRepository.deleteFeature(id);

    if (!deleted) {
      return { success: false, message: MESSAGES.FEATURE.DELETE_FAILED };
    }

    return {
      success: true,
      message: MESSAGES.FEATURE.DELETE_SUCCESS,
      data: deleted,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
  }
};
