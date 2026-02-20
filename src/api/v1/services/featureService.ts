import { IFeature } from "../../../types/featureTypes";
import { FeatureRepository } from "../repository";
import { MESSAGES } from "../../../messages/messages";
import { ApiError } from "../../../utilis/AppError";

// CREATE FEATURE
export const createFeatureService = async (payload: IFeature) => {
  const { title } = payload;
  const existing = await FeatureRepository.findOneFeature({title});

  if (existing) {
    throw new ApiError("feature already exist", 400);
  }

  const created = await FeatureRepository.createFeature(payload);
  return {
    message: MESSAGES.FEATURE.CREATE_SUCCESS,
    data: created,
  };
};

// GET ALL FEATURES
export const getFeaturesService = async (
  query: {
    page?: string;
    limit?: string;
    title?: string;
    description?: string;
    isActive?: string;
  } = {},
) => {
  const page = query.page ? Number(query.page) : 1;
  const limit = query.limit ? Number(query.limit) : 10;

  const filters = {
    title: query.title,
    description: query.description,
    isActive:
      query.isActive !== undefined ? query.isActive === "true" : undefined,
  };

  const result = await FeatureRepository.findFeatures({
    page,
    limit,
    filters,
  });

  return {
    message: MESSAGES.FEATURE.FETCH_SUCCESS,
    data: result.data,
    pagination: {
      page: result.page,
      limit: result.limit,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
    },
  };
};

// GET ONE FEATURE
export const detailFeatureService = async (id: string) => {
  const existing = await FeatureRepository.findFeatureById(id);

  if (!existing) {
    throw new ApiError("Feature is not exsit", 404);
  }

  return {
    message: MESSAGES.FEATURE.FETCH_SUCCESS,
    data: existing,
  };
};

// UPDATE FEATURE
export const updateFeatureService = async (id: string, payload: IFeature) => {
  const updated = await FeatureRepository.updateFeature(id, payload);

  if (!updated) {
    throw new ApiError("Failed to update feature", 400);
  }

  return {
    message: MESSAGES.FEATURE.UPDATE_SUCCESS,
    data: updated,
  };
};

// DELETE FEATURE
export const deleteFeatureService = async (id: string) => {
  const deleted = await FeatureRepository.deleteFeature(id);

  if (!deleted) {
    throw new ApiError("Failed to delete feature", 400);
  }

  return {
    message: MESSAGES.FEATURE.DELETE_SUCCESS,
    data: deleted,
  };
};
