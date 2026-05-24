import mongoose, { Schema, model, HydratedDocument } from "mongoose";
import { IAudit } from "../types/IAudit";

const auditSchema = new Schema<IAudit>(
  {
    entityName: {
      type: String,
      required: true,
      index: true,
    },

    entityId: {
      type: Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    action: {
      type: String,
      enum: ["CREATE", "UPDATE", "DELETE"],
      required: true,
    },

    beforeData: {
      type: Schema.Types.Mixed,
    },

    afterData: {
      type: Schema.Types.Mixed,
    },

    changedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export type AuditDocument = HydratedDocument<IAudit>;

export const Audit = model<IAudit>("Audit", auditSchema);