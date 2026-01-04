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
export const getFeaturesService = async (
  query: {
    page?: string;
    limit?: string;
    name?: string;
    title?: string;
    description?: string;
    isActive?: string;
  } = {}
) => {
  try {
    const page = query.page ? Number(query.page) : 1;
    const limit = query.limit ? Number(query.limit) : 10;

    const filters = {
      name: query.name,
      title: query.title,
      description: query.description,
      isActive:
        query.isActive !== undefined
          ? query.isActive === "true"
          : undefined,
    };

    const result = await FeatureRepository.findFeatures({
      page,
      limit,
      filters,
    });
    console.log("result", result)

    return {
      success: true,
      message: MESSAGES.FEATURE.FETCH_SUCCESS,
      data: result.data,
      pagination: {
        page: result.page,
        limit: result.limit,
        totalItems: result.totalItems,
        totalPages: result.totalPages,
      },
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
