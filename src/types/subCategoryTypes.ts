import { Types } from "mongoose";

export interface ISubCategory {
  name: string;
  description?: string;
  categoryId: Types.ObjectId;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

