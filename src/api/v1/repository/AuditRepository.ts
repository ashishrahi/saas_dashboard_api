import {Audit} from "../../../models/auditModel";
import { IAudit } from "../../../types/IAudit";
import { Document } from "mongoose";

export interface IAuditDocument extends IAudit, Document {}

export const AuditRepository = {

  createAuditLog: async (
    payload: IAudit
  ): Promise<IAuditDocument> => {
    const newAudit = new Audit(payload);
    return await newAudit.save();
  },

 
  findAuditLogs: async (
    query: Partial<IAudit> = {}
  ): Promise<IAuditDocument[]> => {
    return await Audit.find(query).sort({ createdAt: -1 });
  },

  findAuditById: async (
    id: string
  ): Promise<IAuditDocument | null> => {
    return await Audit.findById(id);
  },

 
  findAuditByEntityId: async (
    entityId: string
  ): Promise<IAuditDocument[]> => {
    return await Audit.find({ entityId }).sort({ createdAt: -1 });
  },

};