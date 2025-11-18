import { IPlan } from "../../../types/planTypes";
import { PlanRepository } from "../repository/index";
import { MESSAGES } from "../../../messages/messages";

export const createPlanService = async (payload: IPlan) => {
  try {
    const created = await PlanRepository.createPlan(payload);
    return { success: true, message: MESSAGES.PLAN.CREATE_SUCCESS, data: created };
  } catch (error) {
    return { success: false, message: (error as Error).message };
  }
};

export const getPlansService = async (query: Partial<IPlan> = {}) => {
  try {
    const plans = await PlanRepository.findPlans(query);
    return { success: true, message: MESSAGES.PLAN.FETCH_SUCCESS, data: plans };
  } catch (error) {
    return { success: false, message: (error as Error).message };
  }
};

export const detailPlanService = async (id: string) => {
  try {
    const plan = await PlanRepository.findPlanById(id);
    if (!plan) return { success: false, message: MESSAGES.PLAN.FETCH_FAILED };
    return { success: true, message: MESSAGES.PLAN.FETCH_SUCCESS, data: plan };
  } catch (error) {
    return { success: false, message: (error as Error).message };
  }
};

export const updatePlanService = async (id: string, payload: IPlan) => {
  try {
    const updated = await PlanRepository.updatePlan(id, payload);
    if (!updated) return { success: false, message: MESSAGES.PLAN.UPDATE_FAILED };
    return { success: true, message: MESSAGES.PLAN.UPDATE_SUCCESS, data: updated };
  } catch (error) {
    return { success: false, message: (error as Error).message };
  }
};

export const deletePlanService = async (id: string) => {
  try {
    const deleted = await PlanRepository.deletePlan(id);
    if (!deleted) return { success: false, message: MESSAGES.PLAN.DELETE_FAILED };
    return { success: true, message: MESSAGES.PLAN.DELETE_SUCCESS, data: deleted };
  } catch (error) {
    return { success: false, message: (error as Error).message };
  }
};

export const PlanService = {
  createPlanService,
  getPlansService,
  detailPlanService,
  updatePlanService,
  deletePlanService,
};
