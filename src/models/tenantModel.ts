import mongoose, { Schema, Document } from "mongoose";

export interface ITenant extends Document {
  name: string;
  email: string;
  plan: "FREE" | "PRO";
  isActive: boolean;
}

const tenantSchema = new Schema<ITenant>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    plan: {
      type: String,
      enum: ["FREE", "PRO"],
      default: "FREE",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ITenant>("Tenant", tenantSchema);