import Auth from "../../../models/authModel";
import { IAuthDocument, IAuthInput } from "../../../types/authTypes";
import mongoose from "mongoose";

export const authRepository = {
  createAuth: async (payload: IAuthInput): Promise<IAuthDocument> => {
    const newAuth = new Auth(payload);
    return await newAuth.save();
  },

  countByEmail: async (email: string): Promise<number> => {
    return Auth.countDocuments({ email });
  },

  findAuthByEmail: async (email: string): Promise<IAuthDocument | null> => {
    return Auth.findOne({ email });
  },

  findOneAuth: async (
    email: string,
    tenantId: string
  ): Promise<IAuthDocument | null> => {
    return await Auth.findOne({
      email,
      tenantId: new mongoose.Types.ObjectId(tenantId),
    });
  },

  findAuthById: async (id: string): Promise<IAuthDocument | null> => {
    return await Auth.findById(id);
  },

  updateAuth: async (
    id: string,
    payload: Partial<IAuthInput>
  ): Promise<IAuthDocument | null> => {
    return await Auth.findByIdAndUpdate(id, payload, { new: true });
  },

  deleteAuth: async (id: string): Promise<IAuthDocument | null> => {
    return await Auth.findByIdAndDelete(id);
  },

  // logout helper (keep as is for now)
  findUsersWithValidRefreshTokens: async (): Promise<IAuthDocument[]> => {
    return await Auth.find({
      "refreshTokens.expiresAt": { $gt: new Date() },
    }).exec();
  },
};