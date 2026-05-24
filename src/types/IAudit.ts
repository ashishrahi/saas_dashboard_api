import { Types } from "mongoose";

export type AuditAction = "CREATE" | "UPDATE" | "DELETE";

export interface IAudit {
  entityName: string;

  entityId: Types.ObjectId | string;  // 🔥 fix

  action: AuditAction;

  beforeData?: Record<string, any>;
  afterData?: Record<string, any>;

  changedBy?: Types.ObjectId | string; // 🔥 fix

  createdAt?: Date;
  updatedAt?: Date;
}