import mongoose, { Schema, Document, Types } from "mongoose";
import bcrypt from "bcryptjs";
import { IAuthDocument } from "../types/authTypes";

export interface IRefreshToken {
  tokenHash: string;
  expiresAt: Date;
}

export interface IAuth extends Document {
   _id: Types.ObjectId; 
  tenantId: Types.ObjectId;
  email: string;
  password: string;
  role: "user" | "admin";
  refreshTokens: IRefreshToken[];
  comparePassword(password: string): Promise<boolean>;
}

const RefreshTokenSchema = new Schema<IRefreshToken>(
  {
    tokenHash: { type: String },
    expiresAt: { type: Date },
  },
  { _id: false }
);

const authSchema = new Schema<IAuth>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    refreshTokens: { type: [RefreshTokenSchema], default: [] },
  },
  { timestamps: true }
);

// 🔥 IMPORTANT: tenant-based unique
authSchema.index({ email: 1, tenantId: 1 }, { unique: true });

authSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

authSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model<IAuthDocument>("Auth", authSchema);