import { Document, Types } from "mongoose";

// Interface for refresh token
export interface IRefreshToken {
  tokenHash: string;
  expiresAt: Date;
}

// 🔥 Plain interface for creating auth
export interface IAuthInput {
  tenantId: Types.ObjectId; // ✅ ADD THIS
  email: string;
  password: string;
  role: "user" | "admin";
  refreshTokens?: IRefreshToken[];
}

// 🔥 Mongoose document interface
export interface IAuthDocument extends IAuthInput, Document {
  _id: Types.ObjectId; 
  tenantId: Types.ObjectId; // ✅ ADD (explicit safe)
  refreshTokens: IRefreshToken[];
  comparePassword(password: string): Promise<boolean>;
}

// 🔥 Main auth interface (optional use)
export interface IAuth {
  tenantId: Types.ObjectId; // ✅ ADD
  email: string;
  password: string;
  role: "user" | "admin";
  refreshTokens?: IRefreshToken[];
  createdAt?: Date;
  updatedAt?: Date;
}