import Plan from "../../../models/planModel";
import { IPlan } from "../../../types/planTypes";
import { Document } from "mongoose";

export interface IPlanDocument extends IPlan, Document {}

export const PlanRepository = {
  createPlan: async (payload: IPlan): Promise<IPlanDocument> => {
    const newPlan = new Plan(payload);
    return await newPlan.save();
  },

  findPlans: async (query: Partial<IPlan> = {}): Promise<IPlanDocument[]> => {
    return await Plan.find(query);
  },

  findPlanById: async (id: string): Promise<IPlanDocument | null> => {
    return await Plan.findById(id);
  },

  updatePlan: async (id: string, payload: Partial<IPlan>): Promise<IPlanDocument | null> => {
    return await Plan.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
  },

  deletePlan: async (id: string): Promise<IPlanDocument | null> => {
    return await Plan.findByIdAndUpdate(
      id,
      { isActive: false, deletedAt: new Date() },
      { new: true }
    );
  },
};
