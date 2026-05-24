import mongoose, { Schema, Types, Document } from "mongoose";

export interface IRole extends Document {
  name: string;
  tenantId: Types.ObjectId;
  permissions: string[];
  isActive: boolean;
}

const roleSchema = new Schema<IRole>(
  {
    name: { type: String, required: true },
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },
    permissions: [
  {
    type: Schema.Types.ObjectId,
    ref: "Permission",
  },
],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// same tenant me duplicate role name avoid
roleSchema.index({ name: 1, tenantId: 1 }, { unique: true });

export default mongoose.model<IRole>("Role", roleSchema);