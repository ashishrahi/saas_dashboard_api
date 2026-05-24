import User from "../../../models/userModel";
import { IUser } from "../../../types/userTypes";
import { Document } from "mongoose";

export interface IUserDocument extends IUser, Document {}

export const userRepository = {
  createUser: async (payload: IUser): Promise<IUserDocument> => {
    const user = new User(payload);
    return await user.save();
  },

  findUsers: async (payload: Partial<IUser>): Promise<IUserDocument[]> => {
    return await User.find({
      tenantId: payload.tenantId,
      isActive: true,
    });
  },

  findOneUser: async (query: Partial<IUser>): Promise<IUserDocument | null> => {
    return await User.findOne({
      ...query,
      isActive: true,
    });
  },

  findUserById: async (
    id: string,
    tenantId: string,
  ): Promise<IUserDocument | null> => {
    return await User.findOne({ _id: id, tenantId });
  },

  updateUser: async (
    id: string,
    payload: Partial<IUser>,
  ): Promise<IUserDocument | null> => {
    return await User.findOneAndUpdate(
      {
        _id: id,
        tenantId: payload.tenantId,
      },
      payload,
      { new: true },
    );
  },

  assignRole: async (userId: string, roleId: string, tenantId: string) => {
    return await User.findOneAndUpdate(
      { _id: userId, tenantId },
      { roleId },
      { new: true },
    );
  },

  deleteUser: async (id: string): Promise<IUserDocument | null> => {
    return await User.findByIdAndUpdate(id, { isActive: false }, { new: true });
  },
};
