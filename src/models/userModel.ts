import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
  tenantId: Types.ObjectId;
  authId: Types.ObjectId;
  name: string;
  email: string;
  isActive: boolean;
}

const userSchema = new Schema<IUser>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },
    authId: { type: Schema.Types.ObjectId, ref: "Auth", required: true },
    name: { type: String },
    email: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", userSchema);