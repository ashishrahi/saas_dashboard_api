import { IPlan } from "../../../types/planTypes";
import { PlanRepository } from "../repository/index";
import { MESSAGES } from "../../../messages/messages";
import { ApiError } from "../../../utilis/AppError";

export const createPlanService = async (payload: IPlan) => {
  const created = await PlanRepository.createPlan(payload);
  return {
    message: MESSAGES.PLAN.CREATE_SUCCESS,
    data: created,
  };
};

export const getPlansService = async (query: Partial<IPlan> = {}) => {
  const plans = await PlanRepository.findPlans(query);
  return { message: MESSAGES.PLAN.FETCH_SUCCESS, data: plans };
};

export const detailPlanService = async (id: string) => {
  const plan = await PlanRepository.findPlanById(id);
  if (!plan) {
    throw new ApiError(MESSAGES.PLAN.FETCH_FAILED, 400)
  };
  return { message: MESSAGES.PLAN.FETCH_SUCCESS, data: plan };
};

export const updatePlanService = async (id: string, payload: IPlan) => {
  const updated = await PlanRepository.updatePlan(id, payload);
  if (!updated) { 
    throw new ApiError(MESSAGES.PLAN.UPDATE_FAILED, 400)
    
  };
  return {
    message: MESSAGES.PLAN.UPDATE_SUCCESS,
    data: updated,
  };
};

export const deletePlanService = async (id: string) => {
    const deleted = await PlanRepository.deletePlan(id);
    if (!deleted){
    throw new ApiError(MESSAGES.PLAN.DELETE_FAILED, 400)

    }
    return {
      message: MESSAGES.PLAN.DELETE_SUCCESS,
      data: deleted,
    };
  
};

